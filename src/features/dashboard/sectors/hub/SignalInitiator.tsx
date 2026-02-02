import React, { useState, useEffect } from 'react';
import { YStack, XStack, Text, Spinner, View } from 'tamagui';
import { Fingerprint, Activity, ChevronRight } from '@tamagui/lucide-icons';
import { ReclaimAPI } from '../../../../api/gateway';
import { useLocation } from 'wouter';
import * as Haptics from 'expo-haptics';

export const SignalInitiator = ({ user }: any) => {
  const [status, setStatus] = useState<'LOADING' | 'ENABLED'>('LOADING');
  const [_, setLocation] = useLocation();

  useEffect(() => {
    const evaluate = async () => {
      if (!user?.id) {
        const timer = setTimeout(() => setStatus('ENABLED'), 1500);
        return () => clearTimeout(timer);
      }
      setStatus('ENABLED');
    };
    evaluate();
  }, [user?.id]);

  const handlePress = () => {
    if (status !== 'ENABLED') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setLocation('/report');
  };

  if (status === 'LOADING') {
    return (
      <XStack padding="$6" height={140} alignItems="center" justifyContent="center" space="$3" backgroundColor="rgba(255,255,255,0.02)" borderRadius={24} borderWidth={1} borderColor="rgba(255,255,255,0.05)">
        <Spinner color="$primary" />
        <Text fontSize="$3" color="white" fontWeight="bold">Connecting to Campus...</Text>
      </XStack>
    );
  }

  return (
    <View onPress={handlePress} animation="bouncy" pressStyle={{ scale: 0.98 }} cursor="pointer">
      <YStack 
        height={140} 
        width="100%" 
        borderRadius={24} 
        borderWidth={1} 
        borderColor="rgba(0, 240, 255, 0.3)" 
        backgroundColor="rgba(0, 10, 20, 0.6)"
        justifyContent="center"
      >
        <XStack flex={1} alignItems="center" paddingHorizontal="$6" space="$5">
          <View backgroundColor="#050505" padding="$3" borderRadius={100} borderWidth={1} borderColor="#00F0FF">
            <Fingerprint size={32} color="#00F0FF" />
          </View>
          <YStack flex={1} space="$1">
            <XStack alignItems="center" space="$2">
              <Activity size={12} color="#00F0FF" />
              <Text fontSize="$1" color="#00F0FF" fontWeight="900" letterSpacing={1}>Campus Online</Text>
            </XStack>
            <Text fontSize="$6" fontWeight="900" color="white">Initialize with signal</Text>
            <Text fontSize="$3" color="white" opacity={0.6}>Share info with the campus community.</Text>
          </YStack>
          <ChevronRight size={24} color="white" opacity={0.3} />
        </XStack>
      </YStack>
    </View>
  );
};
