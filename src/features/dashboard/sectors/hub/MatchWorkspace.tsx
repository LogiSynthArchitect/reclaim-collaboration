import React from 'react';
import { YStack, XStack, Text, Card } from 'tamagui';
import { Zap, ChevronRight } from '@tamagui/lucide-icons';
import { MotiView } from 'moti';

/**
 * MATCH_WORKSPACE V7.0 (SERVER_SIDE)
 * Update: Removed local engine logic. Now purely presentation (dumb component).
 * Receives 'matches' prop directly from HubSector.
 */
export const MatchWorkspace = ({ matches = [], onNavigate }: { matches: any[], onNavigate?: (id: string) => void }) => {
  
  // If no matches provided or empty array, show Scanning/Hunting state
  if (!matches || matches.length === 0) {
    return (
      <YStack 
        height={180} 
        alignItems="center" 
        justifyContent="center" 
        space="$2" 
        backgroundColor="rgba(255,180,0,0.04)" 
        borderRadius="$3"
        borderWidth={1}
        borderColor="rgba(255,180,0,0.3)"
      >
        <XStack space="$3" alignItems="center">
          <MotiView
            animate={{ translateX: [0, 15, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ type: 'timing', duration: 3000, loop: true }}
            style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#FFB400' }}
          />
          <MotiView
            animate={{ translateX: [0, -15, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ type: 'timing', duration: 3000, loop: true }}
            style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#FFB400' }}
          />
        </XStack>
        <Text color="white" fontWeight="900" fontSize="$1" letterSpacing={2}>HUNTING...</Text>
        <Text color="white" fontSize="$1" opacity={0.8}>Analyzing correlations...</Text>
      </YStack>
    );
  }

  return (
    <YStack space="$3">
      {matches.map((m) => (
        <Card 
          key={m.id} 
          padding="$3" 
          backgroundColor="rgba(255,180,0,0.03)" 
          bordered 
          borderColor="rgba(255,180,0,0.1)"
          pressStyle={{ scale: 0.98 }}
          onPress={() => onNavigate?.(m.id)}
        >
          <XStack justifyContent="space-between" alignItems="center">
            <YStack space="$1" flex={1}>
              <XStack space="$2" alignItems="center">
                <Zap size={12} color="#FFB400" />
                <Text color="white" fontWeight="bold" fontSize="$2" numberOfLines={1}>{m.title || m.category}</Text>
              </XStack>
              <Text color="#FFB400" fontSize="$1" fontWeight="bold">92% MATCH</Text>
            </YStack>
            <ChevronRight size={16} color="white" opacity={0.4} />
          </XStack>
        </Card>
      ))}
    </YStack>
  );
};