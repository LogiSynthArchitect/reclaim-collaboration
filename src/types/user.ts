export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT',
  CONTRACTOR = 'CONTRACTOR',
  FACULTY = 'FACULTY',
  SECURITY = 'SECURITY',
  STUDENT_PROBATION = 'STUDENT_PROBATION',
  ARCHITECT = 'ARCHITECT'
}

// Backward compatibility alias
export type Role = UserRole;

export enum IdentityState {
  UNVERIFIED = 'UNVERIFIED',
  PENDING_MANUAL = 'PENDING_MANUAL',
  PENDING_REVIEW = 'PENDING_REVIEW',
  VERIFIED = 'VERIFIED',
  FLAGGED = 'FLAGGED',
}

export enum TrustTier {
  NEW_NODE = 'NEW_NODE',
  ESTABLISHED = 'ESTABLISHED',
  VERIFIED_IDENTITY = 'VERIFIED_IDENTITY'
}

export interface CampusUser {
  id: string;
  email: string;
  role: UserRole;
  reputationScore: number;
  
  // [TRUST_MODIFICATION] Added to support Vouching Escrow logic
  escrowedReputation?: number; 
  trustTier: TrustTier;
  
  isVerified: boolean;
  joinedAt: Date;
  indexNumber: string;
  
  // Internal
  passwordHash?: string;
  salt?: string;
  identityState: IdentityState;
}
