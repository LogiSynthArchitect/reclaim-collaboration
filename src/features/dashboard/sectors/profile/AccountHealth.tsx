import React, { useEffect } from 'react';
import { YStack, XStack, Text, View, Button } from 'tamagui';
import { CyberHull } from '../hub/HubShared';
import { MotiView } from 'moti';

/**
 * ACCOUNT_HEALTH V1.0 (CLEAN_STRIKE)
 * - Design: Split-pane monitor for Verification and Security.
 * - Logic: Uses plain English labels only. No icons or symbols.
 * - Performance: Minimalist animation for health check simulation.
 */
export const AccountHealth = ({ user, onTrigger }: any) => {

  useEffect(() => {
    const start = performance.now();
    console.log('[SYSTEM] Account Health Monitor synchronized.');
    return () => {
      const end = performance.now();
      console.log(`[SYSTEM] Health session ended. Duration: ${(end - start).toFixed(2)}ms`);
    };
  }, []);

  return (
    <CyberHull padding={0} overflow="hidden">
      <YStack padding="$4" space="$4">
        
        <Text color="#00F0FF" fontSize="$2" fontWeight="900" letterSpacing={1}>
          ACCOUNT HEALTH
        </Text>

        <XStack space="$4" $sm={{ flexDirection: 'column' }}>
          {/* LEFT PANE: VERIFICATION */}
          <YStack 
            flex={1} 
            padding="$4" 
            backgroundColor="rgba(255,255,255,0.02)" 
            borderRadius="$4" 
            borderWidth={1} 
            borderColor="rgba(255,255,255,0.05)"
          >
            <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700" marginBottom="$1">VERIFICATION</Text>
            <Text color="#00F0FF" fontSize="$5" fontWeight="900" marginBottom="$3">
              {user?.identityState === 'VERIFIED' ? 'Confirmed' : 'In Progress'}
            </Text>
            
            <View height={1} backgroundColor="rgba(255,255,255,0.1)" marginBottom="$3" />
            
            <YStack space="$2">
              <Text color="white" opacity={0.6} fontSize="$1" fontWeight="600">Identity Matches</Text>
              <Text color="white" opacity={0.6} fontSize="$1" fontWeight="600">Photo Approved</Text>
            </YStack>
          </YStack>

          {/* RIGHT PANE: SECURITY */}
          <YStack 
            flex={1} 
            padding="$4" 
            backgroundColor="rgba(255,255,255,0.02)" 
            borderRadius="$4" 
            borderWidth={1} 
            borderColor="rgba(255,255,255,0.05)"
          >
            <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700" marginBottom="$1">SECURITY</Text>
            <Text color="#00F0FF" fontSize="$5" fontWeight="900" marginBottom="$3">Strong</Text>
            
            <View height={1} backgroundColor="rgba(255,255,255,0.1)" marginBottom="$3" />
            
            <YStack space="$2">
              <Text color="white" opacity={0.6} fontSize="$1" fontWeight="600">Privacy Active</Text>
              <Text color="white" opacity={0.6} fontSize="$1" fontWeight="600">Account Protected</Text>
            </YStack>
          </YStack>
        </XStack>

        {/* Guidance Layer */}
        <YStack 
          padding="$3" 
          backgroundColor="rgba(0, 240, 255, 0.03)" 
          borderRadius="$3" 
          borderWidth={1} 
          borderColor="rgba(0, 240, 255, 0.1)"
          space="$1.5"
        >
          <Text color="#00F0FF" fontSize={10} fontWeight="900" letterSpacing={1} marginBottom="$1">GUIDANCE</Text>
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • Verified accounts have a higher influence in the network.
          </Text>
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • High security levels protect your earned reputation points.
          </Text>
        </YStack>

        {/* Action Button */}
        <Button 
          height={40}
          backgroundColor="rgba(255,255,255,0.05)"
          borderWidth={1}
          borderColor="rgba(255,255,255,0.1)"
          onPress={() => onTrigger({ type: 'HEALTH_CHECK' })}
          pressStyle={{ scale: 0.98, backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          <Text color="white" fontWeight="800" fontSize="$2" letterSpacing={1}>RUN HEALTH CHECK</Text>
        </Button>
      </YStack>
    </CyberHull>
  );
};
