import React, { useState } from 'react'
import { YStack, XStack, H4, Text, Separator, View } from 'tamagui'
import { ShieldCheck, Users, Lock, Activity, Clock } from 'lucide-react'
import { IdentityCore } from './profile/IdentityCore'
import { ContactGateway } from './profile/ContactGateway'
import { ForensicLedger } from './profile/ForensicLedger'
import { StatusCard } from './profile/ProfileShared'
import { ProfileWorkspace } from './profile/ProfileWorkspace'
import { IdentityState } from '../../../types/user'

/**
 * PROFILE_SECTOR V5.1 (REFRESH_SYNC)
 * Update: Forces dashboard refresh after mutation success.
 */
export const ProfileSector = ({ user, actions }: any) => {
  const [profileMutation, setProfileMutation] = useState<any>(null);
  const isVerified = user?.identityState === IdentityState.VERIFIED;

  const handleTriggerProfileMutation = (config: any) => {
    setProfileMutation({
      ...config,
      onAbort: () => setProfileMutation(null),
      onCommit: async (val: any) => {
        const res = await actions.onTriggerMutation({
          ...config,
          onCommit: (payload: any) => config.onCommit ? config.onCommit(payload) : actions.updateProfile(payload)
        }).onCommit(val);
        
        // [FIX] Force Dashboard Refresh on Success
        // If the upstream 'onTriggerMutation' doesn't automatically trigger a refresh, we call it here explicitly.
        if (res && !res.error && actions.refresh) {
            await actions.refresh();
        }
        
        return res;
      }
    });
  };

  return (
    <YStack flex={1} position="relative">
      {!!profileMutation && (
        <View position="absolute" top={-20} left={-20} right={-20} bottom={-20} zIndex={5000}><ProfileWorkspace config={profileMutation} /></View>
      )}
      <YStack space="$6" paddingBottom={100} opacity={profileMutation ? 0.2 : 1}>
        <XStack flexWrap="wrap" gap="$6">
          <YStack space="$3" flex={1} minWidth={300} $sm={{ width: '100%', flex: 'none' }}>
            <H4 letterSpacing={2} opacity={0.6} fontSize="$2" color="white">STUDENT ID</H4>
            <IdentityCore user={user} onTrigger={handleTriggerProfileMutation} />
          </YStack>
          <YStack space="$3" flex={1} minWidth={300} $sm={{ width: '100%', flex: 'none' }}>
            <H4 letterSpacing={2} opacity={0.6} fontSize="$2" color="white">CONTACT INFO</H4>
            <ContactGateway user={user} actions={actions} onTrigger={handleTriggerProfileMutation} />
          </YStack>
        </XStack>
        <YStack space="$3">
          <H4 letterSpacing={2} opacity={0.6} fontSize="$2" color="white">PROFILE STATUS</H4>
          <XStack flexWrap="wrap" gap="$3">
            <StatusCard icon={ShieldCheck} label="VERIFIED" value={isVerified ? "YES" : "NO"} color={isVerified ? "$success" : "$primary"} />
            <StatusCard icon={Users} label="TRUST SCORE" value={user?.reputationScore || "100"} color={(user?.reputationScore || 0) > 80 ? "$success" : "$warning"} />
          </XStack>
          <YStack marginTop="$2" padding="$4" backgroundColor="rgba(0, 0, 0, 0.3)" borderRadius={12} borderWidth={1} borderColor="rgba(255, 255, 255, 0.05)" space="$3">
            <XStack space="$3" alignItems="center">
              <YStack padding="$1.5" backgroundColor="rgba(0, 240, 255, 0.1)" borderRadius={6}><Activity size={14} color="#00F0FF" /></YStack>
              <Text fontSize="$1" fontWeight="bold" letterSpacing={1} opacity={0.6} color="white">SECURITY OVERVIEW</Text>
            </XStack>
            <Separator borderColor="rgba(255, 255, 255, 0.05)" />
            <YStack space="$3">
              <SafetyItem icon={Lock} text="Account Secured" time="Active" />
              <SafetyItem icon={ShieldCheck} text="Identity Verified" time="Confirmed" />
            </YStack>
          </YStack>
        </YStack>
        <YStack space="$3">
          <H4 letterSpacing={2} opacity={0.6} fontSize="$2" color="white">RECENT ACTIVITY</H4>
          <ForensicLedger user={user} onTrigger={handleTriggerProfileMutation} />
        </YStack>
      </YStack>
    </YStack>
  );
}

const SafetyItem = ({ icon: Icon, text, time }: any) => (
  <XStack justifyContent="space-between" alignItems="center">
    <XStack space="$3" alignItems="center">
      <YStack padding="$1.5" backgroundColor="rgba(0, 255, 150, 0.05)" borderRadius={6}><Icon size={12} color="#00FF96" /></YStack>
      <Text fontSize="$2" opacity={0.8} fontWeight="500" color="white">{text}</Text>
    </XStack>
    <Text fontSize="$1" opacity={0.4} fontWeight="bold" color="white">{time}</Text>
  </XStack>
);
