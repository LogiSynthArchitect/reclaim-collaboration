import React from 'react'
import { XStack, YStack, Text, styled, View } from 'tamagui'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export const SovereignBanner = ({ type = 'error', message }: { type?: 'error' | 'success', message: string }) => (
  <XStack width="100%" padding="$4" borderRadius={12} backgroundColor={type === 'error' ? 'rgba(255, 60, 60, 0.1)' : 'rgba(0, 255, 150, 0.1)'} borderWidth={1} borderColor={type === 'error' ? 'rgba(255, 60, 60, 0.3)' : 'rgba(0, 255, 150, 0.3)'} space="$3" alignItems="center">
    {type === 'error' ? <AlertCircle size={18} color="#FF3C3C" /> : <CheckCircle2 size={18} color="#00FF96" />}
    <Text fontSize="$2" fontWeight="bold" color="white" flex={1}>{message}</Text>
  </XStack>
);

export const SovereignCard = styled(YStack, {
  backgroundColor: 'rgba(255, 255, 255, 0.03)',
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  animation: 'bouncy',
  cursor: 'pointer',
  hoverStyle: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)' },
  pressStyle: { scale: 0.98 }
})

export const StatusCard = ({ icon: Icon, label, value, color, ...props }: any) => (
  <YStack flex={1} minWidth={140} padding="$4" backgroundColor="rgba(0, 0, 0, 0.3)" borderWidth={1} borderColor="rgba(255, 255, 255, 0.05)" borderRadius={12} space="$3" {...props}>
    <XStack space="$3" alignItems="center">
      <View padding="$1.5" borderRadius={6} backgroundColor={color === '$success' ? 'rgba(0, 255, 150, 0.1)' : 'rgba(0, 240, 255, 0.1)'}>
        {Icon && <Icon size={16} color={color === '$success' ? '#00FF96' : '#00F0FF'} />}
      </View>
      <Text fontSize="$1" letterSpacing={1} opacity={0.6} fontWeight="bold" color="white">{label}</Text>
    </XStack>
    <Text fontSize="$5" fontWeight="bold" color={color} marginLeft="$2">{value}</Text>
  </YStack>
)
