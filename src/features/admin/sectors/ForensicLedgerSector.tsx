import React from 'react';
import { YStack, XStack, Text, ScrollView, View, Input } from 'tamagui';
import { Search, ShieldAlert, Clock, Terminal, Fingerprint } from 'lucide-react';
import { CyberHull, HubCard } from '../../dashboard/sectors/hub/HubShared';
import { useForensicLedger } from '../hooks/useForensicLedger';

export const ForensicLedgerSector = () => {
  const { state, filteredLogs, actions } = useForensicLedger();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack space="$6" padding="$4">
        
        {/* SEARCH BAR */}
        <CyberHull padding="$0" overflow="hidden">
           <XStack alignItems="center" paddingHorizontal="$4" backgroundColor="rgba(255,255,255,0.02)">
              <Search size={18} color="#00F0FF" opacity={0.5} />
              <Input 
                flex={1}
                borderWidth={0}
                backgroundColor="transparent"
                placeholder="SEARCH_LEDGER (Action, UID, or Payload)..."
                placeholderTextColor="rgba(255,255,255,0.2)"
                color="white"
                onChangeText={actions.setSearch}
              />
           </XStack>
        </CyberHull>

        {/* LOG STREAM */}
        <YStack space="$3">
           {filteredLogs.length === 0 ? (
             <View height={200} alignItems="center" justifyContent="center" opacity={0.2}>
                <Text color="white">NO_SECURITY_EVENTS_MATCHED</Text>
             </View>
           ) : (
             filteredLogs.map((log, idx) => (
               <XStack 
                 key={idx} 
                 padding="$3" 
                 backgroundColor="rgba(255,255,255,0.015)" 
                 borderRadius={8}
                 borderLeftWidth={2}
                 borderLeftColor={log.action?.includes('FLAG') ? '#FF3B30' : '#00F0FF'}
                 space="$4"
               >
                 {/* ICON / TYPE */}
                 <View padding="$2" backgroundColor="rgba(255,255,255,0.03)" borderRadius={6} height={40} width={40} alignItems="center" justifyContent="center">
                    <ShieldAlert size={18} color={log.action?.includes('FLAG') ? '#FF3B30' : 'white'} />
                 </View>

                 {/* CONTENT */}
                 <YStack flex={1} space="$1">
                    <XStack justifyContent="space-between" alignItems="flex-start">
                       <Text color="white" fontWeight="900" fontSize="$2" letterSpacing={1}>
                          {log.action || 'UNKNOWN_ACTION'}
                       </Text>
                       <XStack space="$1.5" alignItems="center" opacity={0.4}>
                          <Clock size={10} color="white" />
                          <Text color="white" fontSize="10">
                             {new Date(log.timestamp).toLocaleTimeString()}
                          </Text>
                       </XStack>
                    </XStack>
                    
                    <XStack space="$2" alignItems="center">
                       <Fingerprint size={10} color="#00F0FF" opacity={0.5} />
                       <Text color="#00F0FF" fontSize="10" fontWeight="bold">UID: {log.userId?.slice(0, 12) || 'SYSTEM'}</Text>
                    </XStack>

                    {/* DATA DUMP */}
                    <View 
                      marginTop="$2" 
                      padding="$2" 
                      backgroundColor="black" 
                      borderRadius={4} 
                      borderWidth={1} 
                      borderColor="rgba(255,255,255,0.05)"
                    >
                       <XStack space="$2" alignItems="center" marginBottom="$1" opacity={0.3}>
                          <Terminal size={10} color="white" />
                          <Text color="white" fontSize={8} fontWeight="bold">PAYLOAD_SNAPSHOT</Text>
                       </XStack>
                       <Text color="#00FF96" fontSize={10} fontFamily="monospace" numberOfLines={2}>
                          {JSON.stringify(log.data || log)}
                       </Text>
                    </View>
                 </YStack>
               </XStack>
             ))
           )}
        </YStack>
      </YStack>
    </ScrollView>
  );
};
