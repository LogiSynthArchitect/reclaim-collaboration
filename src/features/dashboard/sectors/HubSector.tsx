import React from 'react';
import { YStack, XStack, H4, ScrollView, Text, View } from 'tamagui';
import { Users, Search } from '@tamagui/lucide-icons';
import { SignalInitiator } from './hub/SignalInitiator';
import { FeedWorkspace } from './hub/FeedWorkspace';
import { MatchWorkspace } from './hub/MatchWorkspace';
import { TelemetryWorkspace } from './hub/TelemetryWorkspace';

/**
 * HUB_SECTOR (V2.3_DATA_PIPELINE)
 * Update: Connected TelemetryWorkspace and MatchWorkspace to live backend props.
 */
export const HubSector = ({ state, onNavigate }: any) => {
  const user = state?.user || {};
  const { matches, health } = state; // Destructure new backend data

  return (
    <YStack flex={1}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10 }}
      >
        <YStack space="$6" paddingBottom={140}>
          {/* Section 1: System Status (Now Live) */}
          <TelemetryWorkspace health={health} />

          {/* Section 2: Active Trigger */}
          <SignalInitiator user={user} />
          
          {/* Sections 3 & 4: Modular Grids with Borders */}
          <XStack 
            flexWrap="wrap" 
            rowGap="$8" 
            columnGap="$6"
            $gtSm={{ flexWrap: 'nowrap' }}
          >
            {/* Community Block */}
            <YStack flex={1.5} minWidth="100%" $gtSm={{ minWidth: 280 }}>
              <View 
                padding="$4" 
                borderRadius="$4" 
                borderWidth={1} 
                borderColor="rgba(255, 255, 255, 0.05)"
                backgroundColor="rgba(255, 255, 255, 0.01)"
              >
                <XStack space="$3" alignItems="center" marginBottom="$4">
                  <Users size={20} color="#00F0FF" />
                  <H4 color="white" fontWeight="900" letterSpacing={2} fontSize="$2" opacity={0.6}>COMMUNITY</H4>
                </XStack>
                <FeedWorkspace />
              </View>
            </YStack>

            {/* Matches Block (Now Live) */}
            <YStack flex={1} minWidth="100%" $gtSm={{ minWidth: 250 }}>
              <View 
                padding="$4" 
                borderRadius="$4" 
                borderWidth={1} 
                borderColor="rgba(255, 255, 255, 0.05)"
                backgroundColor="rgba(255, 255, 255, 0.01)"
              >
                <XStack space="$3" alignItems="center" marginBottom="$4">
                  <Search size={20} color="#FFB400" />
                  <H4 color="white" fontWeight="900" letterSpacing={2} fontSize="$2" opacity={0.6}>MATCHES</H4>
                </XStack>
                <MatchWorkspace matches={matches} onNavigate={onNavigate} />
              </View>
            </YStack>
          </XStack>

          <Text fontSize="$1" opacity={0.2} textAlign="center" fontWeight="bold" marginTop="$4">
            RECLAIM CAMPUS NETWORK
          </Text>
        </YStack>
      </ScrollView>
    </YStack>
  );
};