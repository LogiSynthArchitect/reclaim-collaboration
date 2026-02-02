import React from 'react'
import { YStack, XStack, Text, H4, View } from 'tamagui'
import { Search, PlusSquare } from 'lucide-react'
import { IncidentType } from '../../../types/incident'
import { MotiView } from 'moti'

/**
 * TYPE_SELECTOR V2.0 (KINETIC_FOCUS)
 * Upgrade: Added Moti animations to emphasize selection state.
 */
export const TypeSelector = ({ selected, onSelect }: any) => {
  const Option = ({ type, icon: Icon, title, reputation }: any) => {
    const isActive = selected === type;
    const isInactive = selected && !isActive;

    return (
      <MotiView
        animate={{ 
          scale: isActive ? 1.05 : (isInactive ? 0.95 : 1),
          opacity: isInactive ? 0.5 : 1 
        }}
        transition={{ type: 'spring', damping: 15 }}
        style={{ flex: 1 }}
      >
        <YStack 
          flex={1} padding="$6" borderRadius={16} borderWidth={2} 
          borderColor={isActive ? '#00F0FF' : 'rgba(255,255,255,0.05)'}
          backgroundColor={isActive ? 'rgba(0, 240, 255, 0.05)' : 'rgba(0,0,0,0.2)'}
          alignItems="center" space="$4" cursor="pointer"
          onPress={() => onSelect(type)}
          hoverStyle={{ borderColor: '#00F0FF88' }}
        >
          <View backgroundColor={isActive ? '#00F0FF' : 'rgba(255,255,255,0.1)'} padding="$4" borderRadius={12}>
            <Icon size={32} color={isActive ? 'black' : 'white'} />
          </View>
          <YStack alignItems="center">
            <Text fontWeight="bold" letterSpacing={1} fontSize="$4">{title}</Text>
            <Text fontSize="$1" opacity={0.4} marginTop="$1">REPUTATION: {reputation}</Text>
          </YStack>
        </YStack>
      </MotiView>
    )
  }

  return (
    <YStack space="$6">
      <H4 textAlign="center" letterSpacing={2} color="white" opacity={0.8}>WHICH SIGNAL ARE YOU BROADCASTING?</H4>
      <XStack space="$4">
        <Option type={IncidentType.LOST} icon={Search} title="I LOST SOMETHING" reputation="-2" />
        <Option type={IncidentType.FOUND} icon={PlusSquare} title="I FOUND SOMETHING" reputation="+10" />
      </XStack>
    </YStack>
  )
}
