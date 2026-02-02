import React from 'react';
import { YStack, XStack, Text, ScrollView, View } from 'tamagui';
import { Activity, ShieldAlert, Cpu, Globe } from 'lucide-react';
import { CyberHull, HubCard } from '../../dashboard/sectors/hub/HubShared';
import { useOverwatch } from '../hooks/useOverwatch';

export const OverwatchSector = () => {
  const { state } = useOverwatch();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack space="$5" padding="$4">
        
        {/* SYSTEM VITALITY */}
        <XStack space="$4" $sm={{ flexDirection: 'column' }}>
           <CyberHull flex={1} padding="$4" borderColor="#00FF96">
              <XStack space="$3" alignItems="center">
                 <Globe size={24} color="#00FF96" />
                 <YStack>
                    <Text color="#00FF96" fontSize="$1" fontWeight="bold">MESH_STATUS</Text>
                    <Text color="white" fontSize="$6" fontWeight="900">{state.mesh.status}</Text>
                 </YStack>
              </XStack>
           </CyberHull>
           <CyberHull flex={1} padding="$4">
              <XStack space="$3" alignItems="center">
                 <Cpu size={24} color="#00F0FF" />
                 <YStack>
                    <Text color="#00F0FF" fontSize="$1" fontWeight="bold">AI_CORE_LOAD</Text>
                    <Text color="white" fontSize="$6" fontWeight="900">OPTIMAL</Text>
                 </YStack>
              </XStack>
           </CyberHull>
        </XStack>

        {/* RISK WATCHLIST */}
        <HubCard title="SECURITY_WATCHLIST" icon={<ShieldAlert size={16} color="#FF3B30" />}>
           <YStack space="$3">
              {state.watchlist.map((node, i) => (
                <XStack key={i} padding="$3" backgroundColor="rgba(255,59,48,0.05)" borderRadius={8} borderLeftWidth={2} borderLeftColor="#FF3B30" justifyContent="space-between">
                   <YStack>
                      <Text color="white" fontWeight="bold">UID: {node.userId.slice(0, 12)}</Text>
                      <Text color="#FF3B30" fontSize="$1" fontWeight="bold">{node.status}</Text>
                   </YStack>
                   <Text color="white" fontSize="$4" fontWeight="900">{node.reputation}</Text>
                </XStack>
              ))}
              {state.watchlist.length === 0 && <Text color="white" opacity={0.3} textAlign="center">NO_THREATS_DETECTED</Text>}
           </YStack>
        </HubCard>

      </YStack>
    </ScrollView>
  );
};
