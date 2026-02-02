import { useState, useEffect, useCallback } from 'react';
import { IncidentRepo } from '../../../infra/persistence/repository';
import { Incident, IncidentStatus } from '../../../types/incident';

/**
 * USE_SIGNAL_CONSOLE V1.0
 * Purpose: Administrative control over the Lost & Found lifecycle.
 */
export const useSignalConsole = () => {
  const [state, setState] = useState({
    incidents: [] as Incident[],
    filter: 'ALL' as IncidentStatus | 'ALL',
    isLoading: true,
    isProcessing: false,
    error: null as string | null
  });

  const refresh = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      const all = await IncidentRepo.getAll();
      setState(prev => ({
        ...prev,
        incidents: all.sort((a, b) => b.timestamp - a.timestamp),
        isLoading: false
      }));
    } catch (e) {
      setState(prev => ({ ...prev, isLoading: false, error: "FETCH_ERROR" }));
    }
  }, []);

  const updateIncidentStatus = async (id: string, status: IncidentStatus) => {
    setState(prev => ({ ...prev, isProcessing: true }));
    try {
      const incident = await IncidentRepo.get(id);
      if (incident) {
        incident.status = status;
        // Append administrative event to custody ledger
        incident.custodyLedger = incident.custodyLedger || [];
        incident.custodyLedger.push({
          event: `ADMIN_OVERRIDE: ${status}`,
          actor: 'CUSTODIAN_ROOT',
          timestamp: Date.now(),
          sig: 'SIG_ROOT_ADMIN'
        });
        await IncidentRepo.save(id, incident);
        await refresh();
      }
    } finally {
      setState(prev => ({ ...prev, isProcessing: false }));
    }
  };

  useEffect(() => { refresh(); }, [refresh]);

  return { 
    state, 
    actions: { 
      refresh, 
      setFilter: (f: any) => setState(s => ({...s, filter: f})),
      resolve: (id: string) => updateIncidentStatus(id, IncidentStatus.RESOLVED),
      hold: (id: string) => updateIncidentStatus(id, IncidentStatus.LEGAL_HOLD),
      release: (id: string) => updateIncidentStatus(id, IncidentStatus.OPEN)
    } 
  };
};
