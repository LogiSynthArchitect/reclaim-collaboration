import { IncidentRepo, HandoverRepo, GlobalAnchorRepo } from '../../infra/persistence/repository';
import { CampusUser, UserRole } from '../../types/user';
import { ReputationManager } from '../social/reputation';
import { IncidentStatus } from '../../types/incident';
import CryptoJS from 'crypto-js';

/**
 * RECLAIM CORE: RESOLUTION MANAGER (V6.4_STATE_GUARD)
 */
export class ResolutionManager {
  static async requestGuarantorOTP(incidentId: string, guarantorId: string, actor: CampusUser): Promise<any> {
    if (actor.role !== UserRole.SECURITY && actor.role !== UserRole.ARCHITECT) return { error: "UNAUTHORIZED_ROLE" };

    const allHandovers = await HandoverRepo.getAll();
    if (allHandovers.length >= 10) return { error: "SYSTEM_BUSY" };

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await HandoverRepo.save(incidentId, { incidentId, guarantorId, otp, createdAt: Date.now(), status: 'AWAITING_OTP' });
    return { success: true };
  }

  static async verifyGuarantorOTP(incidentId: string, otp: string, actor: CampusUser, answer?: string): Promise<any> {
    if (actor.role !== UserRole.SECURITY && actor.role !== UserRole.ARCHITECT) return { error: "UNAUTHORIZED_ROLE" };
    
    const state = await HandoverRepo.getById(incidentId);
    if (!state || state.otp !== otp) return { error: "INVALID_OTP" };

    const token = Math.random().toString(36).substring(2);
    await HandoverRepo.save(incidentId, { ...state, token, status: 'TOKEN_ISSUED' });
    
    return { success: true, token, confidence: 0.95 };
  }

  static async finalize(incidentId: string, finderId: string, releaseToken: string, actor: CampusUser): Promise<any> {
    if (actor.role !== UserRole.SECURITY && actor.role !== UserRole.ARCHITECT) return { error: "UNAUTHORIZED_ROLE" };
    
    const state = await HandoverRepo.getById(incidentId);
    if (!state || state.token !== releaseToken || state.status === 'RESOLVED') return { error: "INVALID_TOKEN" };

    const incident = await IncidentRepo.get(incidentId);
    if (!incident) return { error: "NOT_FOUND" };

    // Task 5 Fix: Legal Hold Resolution Guard
    if (incident.status === IncidentStatus.LEGAL_HOLD) {
       throw new Error("OPERATION_DENIED: Incident is under LEGAL_HOLD");
    }

    incident.status = IncidentStatus.RESOLVED;

    incident.custodyLedger = incident.custodyLedger || [];
    const lastEntry = incident.custodyLedger[incident.custodyLedger.length - 1];
    const prevHash = lastEntry 
      ? CryptoJS.SHA256(JSON.stringify(lastEntry)).toString() 
      : 'GENESIS_HASH';

    const newEntry = {
      event: 'HANDOVER_FINALIZED',
      actor: actor.id,
      timestamp: Date.now(),
      sig: `AUTH_TOKEN_${releaseToken.substring(0, 8)}`,
      prevHash
    };
    
    incident.custodyLedger.push(newEntry);

    const ledgerRootHash = CryptoJS.SHA256(JSON.stringify(newEntry)).toString();
    await GlobalAnchorRepo.save(`ANCHOR_${Date.now()}`, {
      id: `ANCHOR_${Date.now()}`,
      hash: ledgerRootHash,
      timestamp: Date.now()
    });

    await IncidentRepo.save(incidentId, incident);
    await HandoverRepo.save(incidentId, { ...state, status: 'RESOLVED' });

    await ReputationManager.adjust(finderId, 50, "Successful Recovery Handover");
    return { success: true };
  }
}
