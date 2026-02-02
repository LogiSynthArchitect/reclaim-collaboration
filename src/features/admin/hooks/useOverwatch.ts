import { useState, useEffect, useCallback } from 'react';
import { UserRepo, IncidentRepo } from '../../../infra/persistence/repository';
import { AdminSurveillance } from '../../../services/admin/surveillance';

export const useOverwatch = () => {
  const [state, setState] = useState({
    mesh: { status: 'ONLINE', nodes: 0, aiCore: 'ACTIVE', latency: '24ms' },
    watchlist: [] as any[],
    stats: { users: 0, openIncidents: 0, resolvedToday: 0 },
    isLoading: true
  });

  const refresh = useCallback(async () => {
    setState(p => ({ ...p, isLoading: true }));
    const [users, incidents, watchlist] = await Promise.all([
      UserRepo.getAll(),
      IncidentRepo.getAll(),
      AdminSurveillance.getWatchlist()
    ]);

    setState({
      mesh: { status: 'ONLINE', nodes: users.length, aiCore: 'ACTIVE', latency: '18ms' },
      watchlist,
      stats: {
        users: users.length,
        openIncidents: incidents.filter(i => i.status === 'OPEN').length,
        resolvedToday: incidents.filter(i => i.status === 'RESOLVED').length
      },
      isLoading: false
    });
  }, []);

  useEffect(() => { refresh(); }, [refresh]);
  return { state, actions: { refresh } };
};
