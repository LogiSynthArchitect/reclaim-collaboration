import { TrustTier } from './user';

export enum IncidentType { LOST = 'LOST', FOUND = 'FOUND' }
export enum IncidentStatus { 
  OPEN = 'OPEN', 
  RECOVERED = 'RECOVERED', 
  CLOSED = 'CLOSED', 
  STAKED = 'STAKED', 
  RESOLVED = 'RESOLVED',
  GUARANTOR_REVOKED = 'GUARANTOR_REVOKED',
  PENDING_AUDIT = 'PENDING_AUDIT',
  LEGAL_HOLD = 'LEGAL_HOLD',
  MATCHED = 'MATCHED'
}

export enum CustodyState { PERSONAL = 'PERSONAL', AUTHORITY = 'AUTHORITY', SECURED_TEMP = 'SECURED_TEMP' }

/**
 * PILLAR 1: TELEMETRY MODELS
 */
export interface SystemHealth {
  meshStatus: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  aiCoreStatus: 'ACTIVE' | 'STANDBY' | 'INITIALIZING';
  latency: number;
  nodeCount: number;
}

/**
 * PILLAR 4: INTELLIGENCE MODELS
 * Bridges the fracture between MatchingEngine and MatchWorkspace.
 */
export interface IntelligenceHit {
  matchId: string;
  matchedIncident: Incident;
  confidenceScore: number;
  reasoning: string;
}

export enum MESH_ERROR_CODE {
  AUTH_REQUIRED = 'AUTH_REQUIRED',
  AUTH_RESTRICTED = 'AUTH_RESTRICTED',
  SLOT_LIMIT_REACHED = 'SLOT_LIMIT_REACHED',
  GUARANTOR_SLOT_LIMIT = 'GUARANTOR_SLOT_LIMIT',
  GUARANTOR_CAPACITY_EXCEEDED = 'GUARANTOR_CAPACITY_EXCEEDED',
  CIRCULAR_TRUST_DETECTED = 'CIRCULAR_TRUST_DETECTED',
  VOUCH_REQUIRED = 'VOUCH_REQUIRED',
  DESCRIPTION_TOO_VAGUE = 'DESCRIPTION_TOO_VAGUE',
  DATABASE_WRITE_FAILURE = 'DATABASE_WRITE_FAILURE',
  UNAUTHORIZED = 'UNAUTHORIZED',
  SYSTEM_OFFLINE = 'SYSTEM_OFFLINE',
  MALFORMED_PAYLOAD = 'MALFORMED_PAYLOAD',
  DUPLICATE_SUBMISSION = 'DUPLICATE_SUBMISSION',
  INSUFFICIENT_ASSETS = 'INSUFFICIENT_ASSETS',
  AI_SCORE_TOO_LOW = 'AI_SCORE_TOO_LOW',
  PRIVACY_VIOLATION = 'PRIVACY_VIOLATION',
  SELF_GUARANTOR_FORBIDDEN = 'SELF_GUARANTOR_FORBIDDEN',
  GUARANTOR_NOT_FOUND = 'GUARANTOR_NOT_FOUND',
  GUARANTOR_NOT_VERIFIED = 'GUARANTOR_NOT_VERIFIED',
  INVALID_TEMPORAL_RANGE = 'INVALID_TEMPORAL_RANGE',
  AVAILABILITY_REQUIRED = 'AVAILABILITY_REQUIRED',
  LOW_ENTROPY_MARKER = 'LOW_ENTROPY_MARKER',
  ILLEGAL_SCHEMA_PROBE = 'ILLEGAL_SCHEMA_PROBE', 
  ASSET_QUOTA_EXCEEDED = 'ASSET_QUOTA_EXCEEDED',
  MIME_TYPE_REJECTED = 'MIME_TYPE_REJECTED',
  GLOBAL_KILLSWITCH_ACTIVE = 'GLOBAL_KILLSWITCH_ACTIVE',
  OPTIMISTIC_LOCK_FAIL = 'OPTIMISTIC_LOCK_FAIL',
  VISUALLY_SIMILAR_EXISTS = 'VISUALLY_SIMILAR_EXISTS',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  IMMUTABLE_FIELD_MODIFICATION_ATTEMPT = 'IMMUTABLE_FIELD_MODIFICATION_ATTEMPT',
  ACCOUNT_LOCKED_SECURITY_RISK = 'ACCOUNT_LOCKED_SECURITY_RISK'
}

export enum IncidentSubcategory { ELECTRONICS = 'ELECTRONICS', KEYS = 'KEYS', WALLET = 'WALLET', BAGS = 'BAGS', DOCUMENTS = 'DOCUMENTS', OTHER = 'OTHER' }

export interface ForensicMarker {
  value: string;
  visibility: 'PUBLIC' | 'PRIVATE';
  maxLength: number;
  hashBeforePersist: boolean;
  charset: 'ANY' | 'ALNUM' | 'TEXT';
}

export interface CustodyEntry {
  event: string;
  actor: string;
  timestamp: number;
  sig: string;
  prevHash?: string;
}

export interface AiContext {
  promptHash: string;
  seed: number;
  temperature: number;
  modelVersion: string;
}

export interface GuarantorSnapshot {
  id: string;
  tier: TrustTier;
  validAt: number;
  signature: string;
}

export interface BaseIncident {
  id: string;
  clientSubmissionId: string;
  reporterId: string;
  category: string;
  subcategory: IncidentSubcategory; 
  title: string;
  description: string;
  location: string;
  sector: string; 
  timestamp: number;
  images: { uris: string[]; minCount: number; fingerprints: string[]; pHashes?: string[] }; 
  markerPublic: ForensicMarker; 
  lockMarkers?: { knowledge: ForensicMarker; temporal?: ForensicMarker; behavioral?: ForensicMarker }; 
  brand?: string; model?: string; walletContents?: string; keyCount?: number;
  guaranteeId?: string;
  guarantorSnapshot?: GuarantorSnapshot;
  visibilityScore?: number; 
  proofEntropyScore?: number; 
  status: IncidentStatus;
  reputationImpact: number;
  aiAbstract: string;
  v: number;
  governanceVersion: string;
  sectorMapVersion: string;
  modelHash?: string; 
  modelVersion?: string; 
  aiContext?: AiContext; 
  custodyLedger?: CustodyEntry[]; 
  _version?: number;
}

export interface LostIncident extends BaseIncident { type: IncidentType.LOST; timeRange: { fromTimestamp: number; toTimestamp: number }; }
export interface FoundIncident extends BaseIncident { type: IncidentType.FOUND; custody: CustodyState; availability: string; foundTimestamp: number; }
export type Incident = LostIncident | FoundIncident;
