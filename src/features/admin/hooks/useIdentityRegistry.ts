import { useState, useEffect, useCallback } from 'react';
import { UserRepo, AssetRepo } from '../../../infra/persistence/repository';
import { ProfileManager } from '../../../logic/iam/profile';
import { CampusUser, IdentityState } from '../../../types/user';

/**
 * USE_IDENTITY_REGISTRY V1.0
 * Purpose: Custodian logic for managing user verification.
 */
export const useIdentityRegistry = () => {
  const [state, setState] = useState({
    pendingUsers: [] as CampusUser[],
    stats: { verified: 0, pending: 0, flagged: 0 },
    isLoading: true,
    isProcessing: false,
    error: null as string | null
  });

  const refresh = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      const allUsers = await UserRepo.getAll();
      
      const pending = allUsers.filter(u => u.identityState === IdentityState.PENDING_REVIEW);
      const stats = {
        verified: allUsers.filter(u => u.identityState === IdentityState.VERIFIED).length,
        pending: pending.length,
        flagged: allUsers.filter(u => u.identityState === IdentityState.FLAGGED).length
      };

      setState(prev => ({
        ...prev,
        pendingUsers: pending,
        stats,
        isLoading: false
      }));
    } catch (e) {
      setState(prev => ({ ...prev, isLoading: false, error: "LOAD_FAILED" }));
    }
  }, []);

  const handleDecision = async (userId: string, newState: IdentityState) => {
    setState(prev => ({ ...prev, isProcessing: true }));
    try {
      const result = await ProfileManager.setIdentityState(userId, newState);
      if (result.success) {
        await refresh();
      } else {
        setState(prev => ({ ...prev, error: result.error || "DECISION_FAILED" }));
      }
    } finally {
      setState(prev => ({ ...prev, isProcessing: false }));
    }
  };

  useEffect(() => { refresh(); }, [refresh]);

  return { 
    state, 
    actions: { 
      verify: (id: string) => handleDecision(id, IdentityState.VERIFIED),
      flag: (id: string) => handleDecision(id, IdentityState.FLAGGED),
      refresh 
    } 
  };
};
