import { IncidentRepo, UserRepo } from '../../infra/persistence/repository';
import { 
  Incident, IncidentStatus, IncidentType, MESH_ERROR_CODE, 
  IncidentSubcategory, LostIncident, FoundIncident, ForensicMarker 
} from '../../types/incident';
import { SessionManager } from '../iam/session';
import { UserRole } from '../../types/user';
import { GeminiService } from '../../services/ai/gemini';
import { JSONDatabase } from '../../infra/storage/json_db';
import { SovereignStorage } from '../../infra/storage/sovereign_storage';
import { IAMValidator } from '../iam/validator';
import CryptoJS from 'crypto-js';

/**
 * RECLAIM CORE: INCIDENT MANAGER (V16.5_ELIGIBILITY_ENFORCEMENT)
 * Update: Implemented multi-tier eligibility checks for Gatekeeper UI.
 */

const IMAGE_MEMORY_MIRROR: Record<string, string> = {};

export class IncidentManager {
  private static killSwitches: Record<string, boolean> = {};

  static async checkEligibility(userId: string): Promise<{ eligible: boolean; error?: string }> {
    try {
      // 1. GLOBAL_PROTOCOL_CHECK (Killswitch)
      const governance = await JSONDatabase.load('governance') || {};
      if (governance['ALL']) {
        return { eligible: false, error: MESH_ERROR_CODE.GLOBAL_KILLSWITCH_ACTIVE };
      }

      // 2. IDENTITY_CHECK
      const user = await UserRepo.get(userId);
      if (!user) return { eligible: false, error: MESH_ERROR_CODE.AUTH_REQUIRED };
      
      // Check for security lockouts or status restrictions
      if ((user as any).status === 'LOCKED' || (user as any).securityFlag) {
        return { eligible: false, error: MESH_ERROR_CODE.ACCOUNT_LOCKED_SECURITY_RISK };
      }

      return { eligible: true };
    } catch (e: any) {
      console.error("[INCIDENT_MANAGER] ELIGIBILITY_FATAL:", e);
      return { eligible: false, error: MESH_ERROR_CODE.SYSTEM_OFFLINE };
    }
  }

  static getRefImage(refId: string): string {
    if (IMAGE_MEMORY_MIRROR[refId]) return IMAGE_MEMORY_MIRROR[refId];
    const persisted = SovereignStorage.getItem(refId);
    if (persisted) {
      IMAGE_MEMORY_MIRROR[refId] = persisted;
      return persisted;
    }
    return 'https://via.placeholder.com/150?text=Expired+Image';
  }

  static async report(rawData: any) {
    try {
      const sessionUser = await SessionManager.getCurrentUser();
      if (!sessionUser) throw { errorCode: MESH_ERROR_CODE.AUTH_REQUIRED };

      const eligibility = await this.checkEligibility(sessionUser.id);
      if (!eligibility.eligible) throw { errorCode: eligibility.error };

      const data = { ...rawData };
      let audit: any;
      
      try {
        audit = await GeminiService.auditBroadcast(data);
      } catch (e: any) { 
        audit = { 
            summary: "AI_OFFLINE_BYPASS: Audit deferred.", 
            visibilityScore: 100, 
            proofEntropyScore: 100,
            modelHash: "FALLBACK_PROTOCOL_V1",
            aiContext: "SIMULATION_MODE"
        }; 
      }

      const incidentId = `INC_${CryptoJS.lib.WordArray.random(4).toString().toUpperCase()}`;

      return await IncidentRepo.saveAtomic(incidentId, async (current, all) => {
        const user = await UserRepo.get(sessionUser.id);
        const processedImages = { uris: [], fingerprints: [], pHashes: [] };
        
        if (data.images && data.images.uris) {
           data.images.uris.forEach((base64: string, index: number) => {
             const refId = `IMG_${incidentId}_${index}`;
             IMAGE_MEMORY_MIRROR[refId] = base64; 
             try {
                SovereignStorage.setItem(refId, base64);
             } catch (err) {
                console.warn("[INCIDENT_MANAGER] Storage Quota Exceeded.");
             }
             (processedImages.uris as any).push(`ref://${refId}`);
           });
        }

        const base: any = {
          id: incidentId, 
          clientSubmissionId: data.clientSubmissionId, 
          reporterId: user!.id,
          status: IncidentStatus.OPEN,
          timestamp: Date.now(), 
          images: processedImages,
          v: 16.0, 
          modelHash: audit.modelHash, 
          aiContext: audit.aiContext,
          custodyLedger: [],
        };

        return { ...base, ...data, images: processedImages };
      });

    } catch (e: any) {
      console.error("[INCIDENT_MANAGER] FATAL REPORT ERROR:", e);
      return { error: e.errorCode || MESH_ERROR_CODE.SYSTEM_OFFLINE, message: e.message || "Request Rejected" };
    }
  }
}
