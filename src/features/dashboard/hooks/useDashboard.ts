import { useState, useEffect, useCallback } from 'react';
import { ReclaimAPI } from '../../../api/gateway';
import { SovereignStorage } from '../../../infra/storage/sovereign_storage';
import { useLocation } from 'wouter';
import { SystemHealth } from '../../../types/incident';

/**
 * CUSTODIAN LOGIC CONTROLLER V2.0
 * Implementation: Data Synchronization & Permission Gating
 * Update: Now fetches 'matches' and 'health' from backend.
 */
export const useDashboard = () => {
  const [view, setView] = useState<'VAULT' | 'WATCHLIST' | 'RESOLUTION'>('VAULT');
  const [incidents, setIncidents] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [matches, setMatches] = useState<any[]>([]);
  const [health, setHealth] = useState<SystemHealth | undefined>(undefined);
  
  const [stats, setStats] = useState({ active: 0, resolved: 0, latency: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [_, setLocation] = useLocation();

  const sync = useCallback(async () => {
    const start = performance.now();
    const token = SovereignStorage.getItem('RECLAIM_TOKEN');
    
    // Permission Gate: Redirect if no sovereign token is found
    if (!token) return setLocation('/');

    const user = await ReclaimAPI.Profile.get(token);
    if ((user as any).error) return setLocation('/');

    // Data Fetching: Parallel execution for low latency
    const [rawIncidents, rawWatchlist, rawMatches, rawHealth] = await Promise.all([
      ReclaimAPI.Incident.getAll(token),
      ReclaimAPI.Admin.getWatchlist(token),
      ReclaimAPI.Matching.get(token),
      ReclaimAPI.System.getHealth(token)
    ]);

    setIncidents(Array.isArray(rawIncidents) ? rawIncidents : []);
    setWatchlist(Array.isArray(rawWatchlist) ? rawWatchlist : []);
    setMatches(Array.isArray(rawMatches) ? rawMatches : []);
    setHealth(rawHealth as SystemHealth);
    
    setStats({
      active: Array.isArray(rawIncidents) ? rawIncidents.filter(i => i.status !== 'RESOLVED').length : 0,
      resolved: 12, // Mocked for initial UI layout
      latency: Math.round(performance.now() - start)
    });

    setIsLoading(false);
    console.log(`[DIAGNOSTIC] Dashboard Sync | ${(performance.now() - start).toFixed(2)}ms`);
  }, [setLocation]);

  useEffect(() => { sync(); }, [sync]);

  return {
    state: { view, setView, incidents, watchlist, matches, health, stats, isLoading },
    actions: { refresh: sync }
  };
};