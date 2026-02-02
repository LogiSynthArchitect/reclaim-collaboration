import React from 'react'
import { YStack, XStack, Text, View } from 'tamagui'
import { MotiView } from 'moti'

export const TemporalDecay = ({ timestamp }: { timestamp: number }) => {
  if (!timestamp) return null;
  const elapsedHours = Math.max(0, (Date.now() - timestamp) / (1000 * 60 * 60));
  const probability = Math.max(10, 100 - (elapsedHours * 5)); 
  const color = probability > 75 ? '#00FF96' : probability > 40 ? '#FFB400' : '#FF3C3C';
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }}>
      <YStack backgroundColor="rgba(255,255,255,0.03)" padding="$3" borderRadius={8} space="$2" borderWidth={1} borderColor={color + '30'}>
         <XStack justifyContent="space-between" alignItems="center">
            <Text fontSize="$2" fontWeight="bold" color={color} letterSpacing={1}>RECOVERY_PROBABILITY</Text>
            <Text fontSize="$3" fontWeight="bold" color={color}>{Math.round(probability)}%</Text>
         </XStack>
         <View height={4} backgroundColor="rgba(0,0,0,0.5)" borderRadius={2} overflow="hidden">
            <View width={`${probability}%`} height="100%" backgroundColor={color} />
         </View>
      </YStack>
    </MotiView>
  )
}
