import React, { useEffect } from 'react';
import { XStack, Text, View } from 'tamagui';
import { Zap, Users, ShieldCheck } from '@tamagui/lucide-icons';
import { SystemHealth } from '../../../../types/incident';
import { MotiView } from 'moti';

/**
 * TELEMETRY_WORKSPACE V5.0 (LIVE_DATA)
 * Update: Now accepts 'health' prop to display live backend data.
 */
export const TelemetryWorkspace = ({ health }: { health?: SystemHealth }) => {
  // Use passed health props or fallback to safe defaults if loading
  const isOnline = health ? health.meshStatus === 'ONLINE' : true;
  const latency = health ? health.latency : '--';
  const nodes = health ? health.nodeCount : '--';

  // Principle 5: Performance tracking & Diagnostic Transparency
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      // console.log(`[SYSTEM] TelemetryWorkspace Render ${(endTime - startTime).toFixed(2)}ms`);
    };
  }, []);

  const Divider = () => (
    <View 
      width={1} 
      height={12} 
      backgroundColor="white" 
      opacity={0.15} 
      marginHorizontal="$4" 
      $sm={{ marginHorizontal: "$2" }}
    />
  );

  return (
    <XStack 
      width="100%" 
      justifyContent="center" 
      alignItems="center"
      paddingVertical="$1"
    >
      {/* 1. SIGNAL STATUS */}
      <XStack space="$2" alignItems="center">
        <MotiView
          from={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          transition={{
            type: 'timing',
            duration: 2000,
            loop: true,
          }}
        >
          <View 
            width={8} 
            height={8} 
            borderRadius={4} 
            backgroundColor={isOnline ? '#00FF9D' : '#FF2E2E'} 
            shadowColor={isOnline ? '#00FF9D' : '#FF2E2E'}
            shadowRadius={10}
          />
        </MotiView>
        <Text 
          color="white" 
          fontSize="$1" 
          fontWeight="700" 
          letterSpacing={1}
          $sm={{ fontSize: 9 }}
        >
          SIGNAL: {isOnline ? 'GOOD' : 'CRITICAL'}
        </Text>
      </XStack>

      <Divider />

      {/* 2. LATENCY (SPEED) */}
      <XStack space="$1.5" alignItems="center">
        <Zap size={12} color="#00F0FF" />
        <Text 
          color="white" 
          fontSize="$1" 
          fontWeight="700" 
          letterSpacing={1}
          $sm={{ fontSize: 9 }}
        >
          SPEED: {latency}ms
        </Text>
      </XStack>

      <Divider />

      {/* 3. MESH DENSITY (PEOPLE) */}
      <XStack space="$1.5" alignItems="center">
        <Users size={12} color="white" opacity={0.6} />
        <Text 
          color="white" 
          fontSize="$1" 
          fontWeight="700" 
          letterSpacing={1}
          $sm={{ fontSize: 9 }}
        >
          PEOPLE: {nodes}
        </Text>
      </XStack>

      <Divider />

      {/* 4. SECURITY PROTOCOL */}
      <XStack space="$1.5" alignItems="center">
        <ShieldCheck size={12} color="#34C759" opacity={0.8} />
        <Text 
          color="white" 
          fontSize="$1" 
          fontWeight="700" 
          letterSpacing={1}
          $sm={{ fontSize: 9 }}
        >
          SECURE
        </Text>
      </XStack>
    </XStack>
  );
};