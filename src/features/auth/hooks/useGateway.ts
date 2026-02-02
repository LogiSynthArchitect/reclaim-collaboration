import { useState, useCallback } from 'react'
import { ReclaimAPI } from '../../../api/gateway'
import { useLocation } from 'wouter'
import { SovereignStorage } from '../../../infra/storage/sovereign_storage'
import { UserRole } from '../../../types/user'

/**
 * GATEWAY_LOGIC V5.1 (SPA_ROUTING_FIX)
 * - Replaced window.location.href with setLocation to preserve session state.
 * - Maintains relaxed validation for testing.
 */
export const useGateway = () => {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [indexNumber, setIndexNumber] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT)
  const [showMeshInfo, setShowMeshInfo] = useState(false)
  const [_, setLocation] = useLocation()

  const isGuardian = role === UserRole.ADMIN || role === UserRole.CONTRACTOR
  const isEmailValid = email.includes('@') && email.includes('.')
  
  const isFormComplete = isRegistering 
    ? (isEmailValid && pass.length >= 3 && (isGuardian || indexNumber.length >= 3))
    : (isEmailValid && pass.length > 0)

  const submit = useCallback(async () => {
    if (!isFormComplete) return;
    setIsLoading(true); setError(null);
    try {
      const result = isRegistering 
        ? await ReclaimAPI.Auth.register({ email, pass, indexNumber: isGuardian ? 'admin' : indexNumber, role })
        : await ReclaimAPI.Auth.login(email, pass)

      if ((result as any).error) {
        setError((result as any).error);
      } else {
        SovereignStorage.setItem('RECLAIM_TOKEN', (result as any).token);
        SovereignStorage.setItem('RECLAIM_ROLE_CACHE', (result as any).role);
        
        // [FIX] Use Client-Side Routing to prevent state wipe
        setLocation('/dashboard');
      }
    } catch (e) {
      setError("SYSTEM_OFFLINE");
    } finally {
      setIsLoading(false);
    }
  }, [email, pass, indexNumber, isRegistering, isGuardian, isFormComplete, role, setLocation]);

  return {
    form: { email, setEmail, pass, setPass, indexNumber, setIndexNumber },
    view: { 
      isRegistering, setIsRegistering, isLoading, error, 
      isGuardian, isFormComplete, isEmailValid, 
      role, setRole, showMeshInfo, setShowMeshInfo
    },
    submit
  }
}
