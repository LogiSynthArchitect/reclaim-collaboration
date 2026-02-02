import React, { useState, useEffect, useCallback } from 'react';
import { YStack, XStack, Text, View } from 'tamagui';
import { Activity } from '@tamagui/lucide-icons';
import { ReclaimAPI } from '../../../../api/gateway';
import { Incident } from '../../../../types/incident';
import { SovereignStorage } from '../../../../infra/storage/sovereign_storage';
import { MotiView } from 'moti';

/**
 * FEED_WORKSPACE V6.3 (LUMEN_RESTORED)
 * Design: Heartbeat Pulse | Full Clarity.
 */
export const FeedWorkspace = () => {
  const [signals, setSignals] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const syncMesh = useCallback(async () => {
    const token = SovereignStorage.getItem('RECLAIM_TOKEN') || '';
    try {
      const data = await ReclaimAPI.Incident.getAll(token);
      if (Array.isArray(data)) {
        setSignals(data.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5));
      }
    } catch (e) {
      console.warn("[MESH_IDLE]");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    syncMesh();
    const heartbeat = setInterval(syncMesh, 20000); 
    return () => clearInterval(heartbeat);
  }, [syncMesh]);

  if (isLoading || signals.length === 0) {
    return (
      <YStack 
        height={180} 
        alignItems="center" 
        justifyContent="center" 
        space="$2" 
        backgroundColor="rgba(255,255,255,0.03)" 
        borderRadius="$3"
        borderWidth={1}
        borderColor="rgba(0, 240, 255, 0.2)"
      >
        <XStack space="$1" alignItems="center">
          <View width={30} height={1} backgroundColor="#00F0FF" opacity={0.6} />
          <MotiView
            from={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ type: 'timing', duration: 2000, loop: true }}
            style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#00F0FF' }}
          />
          <View width={30} height={1} backgroundColor="#00F0FF" opacity={0.6} />
        </XStack>
        <Text color="white" fontWeight="900" fontSize="$1" letterSpacing={2}>MESH_QUIET</Text>
        <Text color="white" fontSize="$1" opacity={0.8}>Listening for signals...</Text>
      </YStack>
    );
  }

  return (
    <YStack space="$2">
      {signals.map((sig) => (
        <XStack key={sig.id} space="$3" alignItems="center" backgroundColor="rgba(255,255,255,0.02)" padding="$3" borderRadius="$3" bordered borderColor="rgba(255,255,255,0.05)">
          <Activity size={14} color={sig.type === 'LOST' ? '#FF3C3C' : '#00FF96'} />
          <YStack flex={1}>
            <Text color="white" fontWeight="bold" fontSize="$2" numberOfLines={1}>{sig.title || sig.category}</Text>
            <Text color="white" opacity={0.6} fontSize="$1">{sig.sector}</Text>
          </YStack>
        </XStack>
      ))}
    </YStack>
  );
};
