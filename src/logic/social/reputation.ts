import { ReputationRepo, IncidentRepo, UserRepo } from '../../infra/persistence/repository';
import { JSONDatabase } from '../../infra/storage/json_db';
import { TrustTier, IdentityState } from '../../types/user';
import { IncidentStatus, MESH_ERROR_CODE } from '../../types/incident';

/**
 * REPUTATION_MANAGER V17.0 (FORENSIC_PROTOCOL_HARDENING)
 * Purpose: Enforces anti-collusion and circular trust detection during staking.
 */
export class ReputationManager {
  static async getReputation(userId: string): Promise<number> { 
    const data = await ReputationRepo.getById(userId) as any;
    return data ? data.score : 0;
  }

  static async checkCurrentStanding(userId: string): Promise<boolean> {
    const user = await UserRepo.get(userId);
    if (!user) return false;
    const reputation = await this.getReputation(userId);
    return reputation > -50 && user.identityState !== IdentityState.FLAGGED;
  }

  /**
   * STAKING_PROTOCOL (V2.0_HARDENED)
   * Implements pre-lock collusion analysis and security logging.
   */
  static async stake(guarantorId: string, incidentId: string): Promise<{ success: boolean; error?: string }> {
    const t0 = performance.now();
    const user = await UserRepo.get(guarantorId);
    const incident = await IncidentRepo.get(incidentId);
    
    if (!user) return { success: false, error: "USER_NOT_FOUND" };
    if (!incident) return { success: false, error: "INCIDENT_NOT_FOUND" };

    // 1. Fundamental Protocol Checks
    if (incident.reporterId === guarantorId) {
      await this.logSecurityEvent(guarantorId, MESH_ERROR_CODE.SELF_GUARANTOR_FORBIDDEN, incidentId);
      return { success: false, error: MESH_ERROR_CODE.SELF_GUARANTOR_FORBIDDEN };
    }

    // 2. Collusion Analysis (The Forensic Shield)
    const isCollusionDetected = await this.analyzeCollusion(guarantorId, incident.reporterId);
    if (isCollusionDetected) {
      await this.logSecurityEvent(guarantorId, MESH_ERROR_CODE.CIRCULAR_TRUST_DETECTED, incidentId);
      return { success: false, error: MESH_ERROR_CODE.CIRCULAR_TRUST_DETECTED };
    }

    // 3. Capacity Check
    const STAKE_AMOUNT = 20;
    if (user.reputationScore < STAKE_AMOUNT) {
      return { success: false, error: "INSUFFICIENT_REPUTATION" };
    }

    // 4. Atomic Points Lock
    user.reputationScore -= STAKE_AMOUNT;
    user.escrowedReputation = (user.escrowedReputation || 0) + STAKE_AMOUNT;
    await UserRepo.save(guarantorId, user);
    await ReputationRepo.save(guarantorId, { score: user.reputationScore });

    // 5. Incident State Promotion
    incident.status = IncidentStatus.STAKED;
    incident.guarantorSnapshot = {
      id: guarantorId,
      tier: user.trustTier,
      validAt: Date.now(),
      signature: `SIG_MESH_${Date.now()}_${guarantorId.slice(0, 4)}`
    };
    await IncidentRepo.save(incidentId, incident);

    await JSONDatabase.appendLog('security', { 
      action: 'STAKE_LOCKED', 
      userId: guarantorId, 
      incidentId, 
      amount: STAKE_AMOUNT,
      duration: performance.now() - t0
    });

    return { success: true };
  }

  private static async logSecurityEvent(userId: string, errorCode: string, incidentId: string) {
    await JSONDatabase.appendLog('security', {
      action: 'PROTOCOL_VIOLATION_REJECTED',
      userId,
      incidentId,
      errorCode,
      timestamp: Date.now()
    });
  }

  static async analyzeCollusion(guarantorId: string, reporterId: string): Promise<boolean> {
    const incidents = await IncidentRepo.getAll();
    const graph: Record<string, Array<{ target: string }>> = {};
    
    incidents.forEach(inc => {
      if (inc.guarantorSnapshot?.id && inc.reporterId) {
        if (!graph[inc.reporterId]) graph[inc.reporterId] = [];
        graph[inc.reporterId].push({ target: inc.guarantorSnapshot.id });
      }
    });

    const visited = new Set<string>();
    const queue: Array<{ id: string, depth: number }> = [{ id: reporterId, depth: 0 }];

    while (queue.length > 0) {
      const { id, depth } = queue.shift()!;
      if (depth >= 3) continue;
      const edges = graph[id] || [];
      for (const edge of edges) {
        if (edge.target === guarantorId) return true;
        if (!visited.has(edge.target)) {
          visited.add(edge.target);
          queue.push({ id: edge.target, depth: depth + 1 });
        }
      }
    }
    return false;
  }

  static async getTrustTier(userId: string, joinedAt: number): Promise<TrustTier> {
    const reputation = await ReputationRepo.getById(userId) as any;
    if (reputation?.isIdentityVerified) return TrustTier.ESTABLISHED;
    const incidents = await IncidentRepo.getAll();
    const resolvedCount = incidents.filter(i => i.reporterId === userId && i.status === 'RESOLVED').length;
    const ageInDays = (Date.now() - joinedAt) / (1000 * 60 * 60 * 24);
    return (resolvedCount >= 3 && ageInDays >= 7) ? TrustTier.ESTABLISHED : TrustTier.NEW_NODE;
  }

  static async adjust(userId: string, change: number, reason: string) {
    const user = await UserRepo.get(userId);
    if (!user) return;
    const currentScore = await this.getReputation(userId);
    const newScore = currentScore + change;
    await ReputationRepo.save(userId, { score: newScore });
    await JSONDatabase.appendLog('security', { action: 'REPUTATION_ADJUST', userId, newScore, reason });
  }
}
