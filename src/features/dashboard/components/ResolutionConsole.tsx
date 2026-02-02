import React, { useState } from 'react'
import { YStack, XStack, Text, H4, Input, Separator, Spinner, View } from 'tamagui'
import { Lock, Unlock, Key, ShieldCheck, UserCheck, RefreshCw } from 'lucide-react'
import { CyberButton } from '../../../components/atoms/CyberButton'
import { ReclaimAPI } from '../../../api/gateway'
import { SovereignStorage } from '../../../infra/storage/sovereign_storage'
import { MotiView, AnimatePresence } from 'moti'

/**
 * RESOLUTION_CONSOLE V1.0 (OMEGA_PROTOCOL)
 * Purpose: Handles the physical handover ceremony (OTP -> Token -> Release).
 */
export const ResolutionConsole = ({ incident, onComplete }: any) => {
  const [step, setStep] = useState<'IDLE' | 'OTP_REQUESTED' | 'TOKEN_READY' | 'COMPLETED'>('IDLE');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [releaseToken, setReleaseToken] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!incident) return (
    <YStack flex={1} justifyContent="center" alignItems="center" opacity={0.3} borderStyle="dashed" borderWidth={1} borderColor="$borderColor" borderRadius={12} padding="$6">
      <Lock size={48} color="white" />
      <Text marginTop="$4" textAlign="center" letterSpacing={2} fontWeight="bold" color="white">AWAITING_SELECTION</Text>
      <Text fontSize="$2" textAlign="center" color="white" maxWidth={200} marginTop="$2">Select a STAKED incident to begin the handover protocol.</Text>
    </YStack>
  );

  const requestOTP = async () => {
    setLoading(true); setError(null);
    try {
      const token = SovereignStorage.getItem('RECLAIM_TOKEN') || '';
      // Simulate API call to backend ResolutionManager
      const res = await ReclaimAPI.Resolution.requestHandover(token, incident.id, incident.guaranteeId);
      if (res.error) throw new Error(res.error);
      setStep('OTP_REQUESTED');
    } catch (e: any) {
      setError(e.message || "HANDOVER_FAILED");
    } finally { setLoading(false); }
  };

  const verifyOTP = async () => {
    setLoading(true); setError(null);
    try {
      const token = SovereignStorage.getItem('RECLAIM_TOKEN') || '';
      const res = await ReclaimAPI.Resolution.verifyHandover(token, incident.id, otp);
      if (res.error) throw new Error(res.error);
      setReleaseToken(res.token);
      setStep('TOKEN_READY');
    } catch (e: any) {
      setError("INVALID_OTP_SIGNATURE");
    } finally { setLoading(false); }
  };

  const finalizeHandover = () => {
    // In a real scenario, this would call 'finalize' endpoint.
    // For now, we simulate success and clear the board.
    setStep('COMPLETED');
    setTimeout(onComplete, 2000);
  };

  return (
    <YStack flex={1} backgroundColor="rgba(0,0,0,0.3)" borderRadius={16} borderWidth={1} borderColor="$borderColor" padding="$5" space="$4">
      {/* HEADER */}
      <XStack justifyContent="space-between" alignItems="center">
        <XStack space="$2" alignItems="center">
          <ShieldCheck size={20} color="#00F0FF" />
          <H4 fontSize="$4" letterSpacing={1} color="white">HANDOVER_PROTOCOL</H4>
        </XStack>
        <View paddingHorizontal="$2" paddingVertical="$1" backgroundColor="rgba(0, 240, 255, 0.1)" borderRadius={4}>
          <Text fontSize="$1" fontWeight="bold" color="#00F0FF">{incident.id.slice(-6)}</Text>
        </View>
      </XStack>

      <Separator borderColor="rgba(255,255,255,0.1)" />

      {/* ERROR BANNER */}
      {error && (
        <MotiView from={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <XStack backgroundColor="rgba(255, 60, 60, 0.1)" padding="$3" borderRadius={8} space="$2" alignItems="center" borderColor="#FF3C3C" borderWidth={1}>
            <ShieldAlert size={16} color="#FF3C3C" />
            <Text fontSize="$2" color="#FF3C3C" fontWeight="bold">{error}</Text>
          </XStack>
        </MotiView>
      )}

      {/* STAGE 1: GUARANTOR AUTH */}
      {step === 'IDLE' && (
        <YStack space="$4" flex={1} justifyContent="center">
          <YStack space="$2">
            <Text color="white" opacity={0.6} fontSize="$2">GUARANTOR_ID</Text>
            <Input value={incident.guaranteeId || 'NO_GUARANTOR'} disabled backgroundColor="$backgroundStrong" color="white" opacity={0.5} />
          </YStack>
          <CyberButton onPress={requestOTP} disabled={loading}>
            {loading ? <Spinner color="black" /> : 'REQUEST_OTP_AUTHORIZATION'}
          </CyberButton>
        </YStack>
      )}

      {/* STAGE 2: OTP VERIFICATION */}
      {step === 'OTP_REQUESTED' && (
        <MotiView from={{ opacity: 0, translateX: 20 }} animate={{ opacity: 1, translateX: 0 }} style={{ flex: 1 }}>
          <YStack space="$4" flex={1} justifyContent="center">
            <XStack space="$2" alignItems="center" justifyContent="center" paddingBottom="$4">
              <UserCheck size={32} color="#00F0FF" />
              <Text fontSize="$5" fontWeight="bold" color="white">AWAITING_INPUT</Text>
            </XStack>
            <Text textAlign="center" opacity={0.6} color="white">Enter the 6-digit code sent to the Guarantor.</Text>
            <Input 
              value={otp} 
              onChangeText={setOtp} 
              placeholder="XXX-XXX" 
              textAlign="center" 
              fontSize="$6" 
              letterSpacing={4} 
              backgroundColor="rgba(0,0,0,0.5)" 
              borderColor="$primary" 
              height={60}
              maxLength={6}
            />
            <CyberButton onPress={verifyOTP} disabled={loading || otp.length < 6}>
              {loading ? <Spinner color="black" /> : 'VERIFY_SIGNATURE'}
            </CyberButton>
          </YStack>
        </MotiView>
      )}

      {/* STAGE 3: TOKEN RELEASE */}
      {step === 'TOKEN_READY' && (
        <MotiView from={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1 }}>
          <YStack space="$4" flex={1} justifyContent="center" alignItems="center" backgroundColor="rgba(0, 255, 150, 0.05)" borderRadius={12} borderWidth={1} borderColor="#00FF96">
            <Unlock size={48} color="#00FF96" />
            <Text fontSize="$3" fontWeight="bold" color="#00FF96" letterSpacing={2}>RELEASE_AUTHORIZED</Text>
            <YStack padding="$4" backgroundColor="black" borderRadius={8} width="100%" alignItems="center">
              <Text fontFamily="monospace" fontSize="$5" color="white" fontWeight="bold">{releaseToken}</Text>
            </YStack>
            <Text fontSize="$2" opacity={0.6} textAlign="center" color="white">Provide this token to the Claimant to finalize custody transfer.</Text>
            <CyberButton variant="outline" onPress={finalizeHandover} width="100%" borderColor="#00FF96">
              <Text color="#00FF96" fontWeight="bold">CLOSE_CASE_FILE</Text>
            </CyberButton>
          </YStack>
        </MotiView>
      )}

      {/* STAGE 4: COMPLETED */}
      {step === 'COMPLETED' && (
        <YStack flex={1} justifyContent="center" alignItems="center" space="$4">
          <RefreshCw size={48} color="#00F0FF" />
          <Text fontSize="$3" fontWeight="bold" color="white">SYNCHRONIZING_LEDGER...</Text>
        </YStack>
      )}
    </YStack>
  )
}
