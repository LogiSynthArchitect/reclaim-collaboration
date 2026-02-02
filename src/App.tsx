import { useState, useEffect } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { AppShell } from './providers/AppShell'
import { Gateway } from './features/auth/screens/Gateway'
import { Onboarding } from './features/auth/screens/Onboarding'
import { Dashboard } from './features/dashboard/screens/Dashboard'
import { StudentDashboard } from './features/dashboard/screens/StudentDashboard'
import { ReportFlow } from './features/reports/screens/ReportFlow'
import { SovereignStorage } from './infra/storage/sovereign_storage'
import { ReclaimAPI } from './api/gateway'
import { UserRole } from './types/user'

export default function App() {
  const [location, setLocation] = useLocation();
  const [userRole, setUserRole] = useState<string | null>(() => SovereignStorage.getCachedRole());
  const [isSyncing, setIsSyncing] = useState(true);

  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return SovereignStorage.getItem('RECLAIM_ONBOARDING_COMPLETE') !== 'true';
  });

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setIsSyncing(false);
    }, 3000);

    const syncSession = async () => {
      const token = SovereignStorage.getItem('RECLAIM_TOKEN');
      if (token) {
        try {
          const profile = await ReclaimAPI.Profile.get(token);
          if (profile && !(profile as any).error) {
            const role = (profile as any).role;
            setUserRole(role);
            SovereignStorage.setItem('RECLAIM_ROLE_CACHE', role);
          }
        } catch (e) {
          SovereignStorage.removeItem('RECLAIM_TOKEN');
          setUserRole(null);
          if (location.startsWith('/dashboard')) setLocation('/');
        }
      }
      setIsSyncing(false);
      clearTimeout(safetyTimer);
    };
    syncSession();
    return () => clearTimeout(safetyTimer);
  }, []);

  if (isSyncing) {
    return (
      <AppShell>
         <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: '#050505', color: '#00F0FF', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
           Connecting to Campus...
         </div>
      </AppShell>
    );
  }

  const isGuardian = userRole === UserRole.SECURITY || userRole === UserRole.ARCHITECT || userRole === UserRole.ADMIN;

  return (
    <AppShell>
      <Switch>
        {showOnboarding ? (
          <Route path="/">
            <Onboarding onComplete={() => {
              SovereignStorage.setItem('RECLAIM_ONBOARDING_COMPLETE', 'true');
              setShowOnboarding(false);
            }} />
          </Route>
        ) : (
          <Route path="/" component={Gateway} />
        )}
        <Route path="/dashboard">
          {isGuardian ? <Dashboard /> : (userRole ? <StudentDashboard /> : <Gateway />)}
        </Route>
        <Route path="/report" component={ReportFlow} />
        <Route>
          <div style={{color: 'white', padding: '20px'}}>404: Page Not Found</div>
        </Route>
      </Switch>
    </AppShell>
  )
}
