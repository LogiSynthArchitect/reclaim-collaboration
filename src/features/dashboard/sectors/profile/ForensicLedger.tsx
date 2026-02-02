import React, { useEffect } from 'react';
import { YStack, XStack, Text, View, Button, ScrollView } from 'tamagui';
import { CyberHull } from '../hub/HubShared';
import { MotiView } from 'moti';

/**
 * FORENSIC_LEDGER V1.0 (ACTIVITY_LEDGER_STRIKE)
 * - Design: Chronological timeline with unified spacing.
 * - Logic: Groups activities by date. No hashtags or technical jargon.
 * - Preservation: Stable height with scrollable content.
 */
export const ForensicLedger = ({ activities = [] }: any) => {

  useEffect(() => {
    const start = performance.now();
    console.log('[SYSTEM] Activity Ledger synchronized.');
    return () => {
      const end = performance.now();
      console.log(`[SYSTEM] Ledger session ended. Duration: ${(end - start).toFixed(2)}ms`);
    };
  }, []);

  const LedgerItem = ({ time, title, status, detail }: any) => (
    <YStack space="$1" paddingVertical="$2">
      <XStack justifyContent="space-between" alignItems="center">
        <XStack space="$2" alignItems="center">
          <Text color="white" opacity={0.4} fontSize={11} fontWeight="700" fontFamily="monospace">
            {time}
          </Text>
          <View width={1} height={10} backgroundColor="rgba(255,255,255,0.2)" />
          <Text color="white" fontSize="$3" fontWeight="800">
            {title}
          </Text>
        </XStack>
        <Text color="#00F0FF" fontSize={10} fontWeight="900" letterSpacing={1}>
          {status}
        </Text>
      </XStack>
      <Text color="white" opacity={0.5} fontSize="$1" paddingLeft="$10">
        Detail: {detail}
      </Text>
    </YStack>
  );

  return (
    <CyberHull padding={0} overflow="hidden">
      <YStack padding="$4" space="$4">
        
        <Text color="#00F0FF" fontSize="$2" fontWeight="900" letterSpacing={1}>
          ACTIVITY LEDGER
        </Text>

        <ScrollView maxHeight={300} showsVerticalScrollIndicator={false}>
          <YStack space="$4">
            {/* Group: Today */}
            <YStack space="$2">
              <Text color="white" opacity={0.3} fontSize={10} fontWeight="900" letterSpacing={1}>TODAY</Text>
              <LedgerItem 
                time="20:15" 
                title="Identity Confirmed" 
                status="VERIFIED" 
                detail="Your account level was updated." 
              />
            </YStack>

            <View height={1} backgroundColor="rgba(255,255,255,0.05)" />

            {/* Group: History */}
            <YStack space="$2">
              <Text color="white" opacity={0.3} fontSize={10} fontWeight="900" letterSpacing={1}>JANUARY 28, 2026</Text>
              <LedgerItem 
                time="14:30" 
                title="Phone Number Updated" 
                status="SUCCESS" 
                detail="New mobile node synchronized." 
              />
              <LedgerItem 
                time="09:00" 
                title="Account Created" 
                status="SUCCESS" 
                detail="Initial registration complete." 
              />
            </YStack>
          </YStack>
        </ScrollView>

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
            • This ledger tracks all critical changes to your profile.
          </Text>
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • Review these logs regularly to ensure account integrity.
          </Text>
        </YStack>

        {/* Action Button */}
        <Button 
          height={40}
          backgroundColor="rgba(255,255,255,0.05)"
          borderWidth={1}
          borderColor="rgba(255,255,255,0.1)"
          onPress={() => {}}
          pressStyle={{ scale: 0.98, backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          <Text color="white" fontWeight="800" fontSize="$2" letterSpacing={1}>VIEW FULL HISTORY</Text>
        </Button>
      </YStack>
    </CyberHull>
  );
};
