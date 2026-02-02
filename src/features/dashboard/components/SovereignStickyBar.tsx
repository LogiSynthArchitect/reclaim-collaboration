import React from 'react'
import { XStack, Text, View } from 'tamagui'
import { Zap, ShieldCheck } from 'lucide-react'
import { ReputationBadge } from './DashboardShared'

export const SovereignStickyBar = ({ user }: any) => (
  <XStack 
    padding="$4" 
    backgroundColor="rgba(10, 10, 10, 0.95)" 
    borderBottomWidth={1} 
    borderColor="rgba(255, 255, 255, 0.05)" 
    justifyContent="space-between" 
    alignItems="center"
    zIndex={1000}
  >
    <XStack space="$3" alignItems="center">
      <Zap size={20} color="#00F0FF" />
      <Text fontWeight="bold" letterSpacing={4} color="white">RECLAIM_MESH</Text>
    </XStack>
    <XStack space="$4" alignItems="center">
      {user && <ReputationBadge score={user.reputationScore} />}
    </XStack>
  </XStack>
)
