import React from 'react'
import { YStack, Text, XStack, Card, Circle, View, Separator, Spinner, styled } from 'tamagui'
import { 
  Search, PlusSquare, MapPin, Calendar, ArrowRight, 
  Tag, ShieldCheck, ShieldAlert, Star
} from 'lucide-react'
import { IncidentStatus, IncidentType } from '../../../types/incident'

/**
 * DASHBOARD_SHARED V3.6 (TOTAL_RESTORATION)
 * Fix: Restored all missing exports (ReputationBadge, Preloader, StepIndicator).
 * Logic: Applied high-contrast Obsidian theme to all shared cards.
 */

export const ReputationBadge = ({ score }: { score: number }) => {
  const isHealthy = score >= 50;
  const isCritical = score <= -50;
  const color = isCritical ? '#FF003C' : isHealthy ? '#00F0FF' : '#FFD700';
  
  return (
    <XStack space="$2" alignItems="center" backgroundColor="rgba(0, 0, 0, 0.4)" paddingHorizontal="$3" paddingVertical="$1" borderRadius="$10" borderWidth={1} borderColor="rgba(0, 240, 255, 0.2)">
      {isHealthy ? <Star size={12} color="#00F0FF" fill="#00F0FF" /> : <ShieldAlert size={12} color="#FF003C" />}
      <Text fontSize="$2" fontWeight="bold" color={color} letterSpacing={1}>{score}</Text>
    </XStack>
  );
};

export const HubPreloader = () => (
  <YStack flex={1} alignItems="center" justifyContent="center" backgroundColor="rgba(10, 10, 10, 0.98)" space="$4">
    <Spinner size="large" color="$primary" />
    <Text letterSpacing={4} fontSize="$1" opacity={0.5} fontWeight="bold" color="white">SYNCHRONIZING_MESH...</Text>
  </YStack>
);

export const StepIndicator = ({ current, total, label }: { current: number, total: number, label: string }) => (
  <YStack space="$2">
    <XStack justifyContent="space-between" alignItems="center">
      <Text fontSize="$1" opacity={0.5} letterSpacing={1} fontWeight="bold" color="white">STAGE_{current}_OF_{total}</Text>
      <Text fontSize="$1" color="$primary" fontWeight="bold" letterSpacing={1}>{label.toUpperCase()}</Text>
    </XStack>
    <XStack height={4} backgroundColor="rgba(255,255,255,0.05)" borderRadius={2} overflow="hidden">
      <View height="100%" backgroundColor="$primary" width={`${(current / total) * 100}%`} />
    </XStack>
  </YStack>
);

export const SelectionCard = styled(Card, {
  padding: '$4',
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  borderRadius: '$4',
  borderWidth: 1,
  borderColor: 'rgba(0, 240, 255, 0.15)',
  pressStyle: { scale: 0.97, borderColor: '$primary' },
  variants: {
    active: {
      true: {
        borderColor: '$primary',
        backgroundColor: 'rgba(0, 240, 255, 0.05)',
      }
    }
  }
})

export const PersonalIncidentCard = ({ data }: any) => {
  const isLost = data.type === IncidentType.LOST;
  const statusColor = data.status === IncidentStatus.MATCHED ? '$primary' : 
                      data.status === IncidentStatus.RESOLVED ? '$success' : '$color';
  
  const typeColor = isLost ? '#FF003C' : '#00FF96';
  const typeBg = isLost ? 'rgba(255, 0, 60, 0.08)' : 'rgba(0, 255, 150, 0.08)';

  return (
    <Card padding="$4" backgroundColor="rgba(0, 0, 0, 0.3)" borderColor="rgba(255, 255, 255, 0.05)" borderWidth={1}>
      <XStack space="$4" alignItems="center">
        <Circle size={44} backgroundColor={typeBg} borderWidth={1} borderColor="rgba(255, 255, 255, 0.1)">
          {isLost ? <Search size={20} color={typeColor} /> : <PlusSquare size={20} color={typeColor} />}
        </Circle>
        <YStack flex={1} space="$1">
          <XStack justifyContent="space-between">
            <YStack>
              <Text fontWeight="bold" fontSize="$3" letterSpacing={1} color="white">{data.title.toUpperCase()}</Text>
              <Text fontSize="$1" color="$primary" fontWeight="bold">{data.category || 'GENERAL'}</Text>
            </YStack>
            <Text fontSize="$1" fontWeight="bold" color={statusColor}>{data.status}</Text>
          </XStack>
          <Separator marginVertical="$2" opacity={0.05} />
          <XStack space="$3" opacity={0.4}>
            <Text fontSize="$1" color="white">{new Date(data.createdAt || Date.now()).toLocaleDateString()}</Text>
          </XStack>
        </YStack>
      </XStack>
    </Card>
  )
}

export const EmptyMeshPlaceholder = () => (
  <YStack padding="$10" alignItems="center" space="$4" opacity={0.2}>
    <Search size={44} color="$primary" />
    <Text textAlign="center" letterSpacing={3} fontWeight="bold" color="white">NO_ACTIVE_SIGNALS</Text>
  </YStack>
)
