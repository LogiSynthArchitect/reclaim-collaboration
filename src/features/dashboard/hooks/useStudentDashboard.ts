import { useState, useEffect, useCallback } from 'react';
import { Incident, IntelligenceHit, SystemHealth } from '../../../types/incident';
import { ReputationManager } from '../../../logic/social/reputation';
import { UserRepo } from '../../../infra/persistence/repository';
import { ReclaimAPI } from '../../../api/gateway';
import { SovereignStorage } from '../../../infra/storage/sovereign_storage';

/**
 * USE_STUDENT_DASHBOARD V3.3 (MATCH_SYNC_FIX)
 * - Fix: Added 'matches' state container.
 * - Fix: Integrated ReclaimAPI to fetch live matches.
 */
export const useStudentDashboard = () => {
  const [state, setState] = useState({
    user: {
      id: 'user-alpha-001',
      name: 'Sovereign Student',
      email: 'student@reclaim.protocol',
      indexNumber: '...',
      status: 'ACTIVE'
    },
    reputationStats: {
      reputationScore: 0,
      escrowedReputation: 0
    },
    feed: [] as Incident[],
    intelligenceHits: [] as IntelligenceHit[],
    matches: [] as any[], // [ADDED]
    telemetry: {
      meshStatus: 'OFFLINE',
      aiCoreStatus: 'INACTIVE',
      latency: 0,
      nodeCount: 0
    } as SystemHealth,
    activeSector: 'HUB',
    isLoading: true
  });

  const syncState = useCallback(async () => {
    const t0 = performance.now();
    try {
      const token = SovereignStorage.getItem('RECLAIM_TOKEN');
      
      // Parallel Fetch: User Data + Matches
      const [user, matches] = await Promise.all([
        UserRepo.get(state.user.id),
        token ? ReclaimAPI.Matching.get(token) : Promise.resolve([])
      ]);
      
      // Update local state with real backend properties
      setState(prev => ({
        ...prev,
        user: {
          ...prev.user,
          indexNumber: user?.indexNumber || 'UNKNOWN',
          name: user?.name || prev.user.name
        },
        reputationStats: {
          reputationScore: user?.reputationScore || 0,
          escrowedReputation: user?.escrowedReputation || 0
        },
        matches: Array.isArray(matches) ? matches : [], // [SYNCED]
        isLoading: false
      }));

      const t1 = performance.now();
      console.log(`[DIAGNOSTIC] STATE_SYNC_COMPLETED | Duration: ${(t1 - t0).toFixed(2)}ms`);
    } catch (error) {
      console.error("[DIAGNOSTIC] STATE_SYNC_FAILED", error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, [state.user.id]);

  useEffect(() => {
    syncState();
  }, [syncState]);

  const actions = {
    setSector: (sector: string) => setState(prev => ({ ...prev, activeSector: sector })),
    vouch: async (incidentId: string) => {
      const result = await ReputationManager.stake(state.user.id, incidentId);
      if (result.success) await syncState();
      return result;
    },
    refresh: syncState
  };

  return { state, actions };
};
