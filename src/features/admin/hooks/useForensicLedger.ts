import { useState, useEffect, useCallback } from 'react';
import { JSONDatabase } from '../../../infra/storage/json_db';

/**
 * USE_FORENSIC_LEDGER V1.0
 * Purpose: Provides a searchable interface for system security logs.
 */
export const useForensicLedger = () => {
  const [state, setState] = useState({
    logs: [] as any[],
    searchTerm: '',
    isLoading: true,
    error: null as string | null
  });

  const refresh = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      const securityLogs = await JSONDatabase.load('security') || [];
      // Sort by timestamp descending (newest first)
      const sorted = Array.isArray(securityLogs) 
        ? [...securityLogs].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
        : [];
        
      setState(prev => ({
        ...prev,
        logs: sorted,
        isLoading: false
      }));
    } catch (e) {
      setState(prev => ({ ...prev, isLoading: false, error: "LOG_ACCESS_DENIED" }));
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const filteredLogs = state.logs.filter(log => {
    if (!state.searchTerm) return true;
    const search = state.searchTerm.toLowerCase();
    return (
      log.action?.toLowerCase().includes(search) ||
      log.userId?.toLowerCase().includes(search) ||
      JSON.stringify(log.data || {}).toLowerCase().includes(search)
    );
  });

  return { 
    state, 
    filteredLogs,
    actions: { 
      refresh,
      setSearch: (term: string) => setState(s => ({ ...s, searchTerm: term }))
    } 
  };
};
