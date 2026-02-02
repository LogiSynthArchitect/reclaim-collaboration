import { useState, useEffect, useCallback } from 'react';
import { ReclaimAPI } from '../../../api/gateway';
import { SovereignStorage } from '../../../infra/storage/sovereign_storage';
import { Incident } from '../../../types/incident';

/**
 * USE_TRUST_SECTOR V2.0 (GATEWAY_COMPLIANCE)
 * - Fix: Removed direct Repo access. Now routes via ReclaimAPI.
 * - Fix: Aligned state mapping with Backend API responses.
 */
export const useTrustSector = () => {
  const [state, setState] = useState({
    reputation: 0,
    escrowed: 0,
    indexNumber: '...',
    trustTier: 'NEW_NODE',
    vouchRequests: [] as Incident[],
    isLoading: true,
    isProcessing: false,
    error: null as string | null,
    success: null as string | null
  });

  const refresh = useCallback(async () => {
    const token = SovereignStorage.getItem('RECLAIM_TOKEN');
    if (!token) return;

    // 1. Parallel Fetch via Gateway
    const [profile, stats, allIncidents] = await Promise.all([
      ReclaimAPI.Profile.get(token),
      ReclaimAPI.Reputation.getStats(token),
      ReclaimAPI.Incident.getAll(token)
    ]);

    // 2. Filter Requests (Client-side logic applied to Backend Data)
    const requests = Array.isArray(allIncidents) 
      ? allIncidents.filter((inc: Incident) => 
          inc.status === 'OPEN' && 
          inc.type === 'LOST' && 
          inc.reporterId !== (profile as any).id
        )
      : [];

    // 3. Update State
    setState(prev => ({
      ...prev,
      reputation: (stats as any).score || 0,
      escrowed: (stats as any).escrow || 0,
      indexNumber: (profile as any).indexNumber || 'UNKNOWN',
      trustTier: (stats as any).tier || 'NEW_NODE',
      vouchRequests: requests,
      isLoading: false
    }));
  }, []);

  const vouchForIncident = async (incidentId: string) => {
    const token = SovereignStorage.getItem('RECLAIM_TOKEN');
    if (!token) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null, success: null }));
    
    try {
      // 4. Action via Gateway
      const result = await ReclaimAPI.Reputation.stake(token, incidentId);
      
      if (result.success) {
        setState(prev => ({ ...prev, isProcessing: false, success: "STAKE_CONFIRMED" }));
        await refresh(); 
      } else {
        setState(prev => ({ ...prev, isProcessing: false, error: result.error || "STAKE_FAILED" }));
      }
    } catch (e) {
       setState(prev => ({ ...prev, isProcessing: false, error: "NETWORK_FAILURE" }));
    }
  };

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { state, actions: { vouchForIncident, refresh } };
};
