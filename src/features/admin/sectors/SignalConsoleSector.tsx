import React from 'react';
import { YStack, XStack, Text, Button, ScrollView, View, Badge } from 'tamagui';
import { Radar, Gavel, CheckCircle, AlertOctagon, MapPin, Package } from 'lucide-react';
import { CyberHull, HubCard } from '../../dashboard/sectors/hub/HubShared';
import { useSignalConsole } from '../hooks/useSignalConsole';
import { AssetHydrator } from '../components/AssetHydrator';
import { IncidentStatus } from '../../../types/incident';

export const SignalConsoleSector = () => {
  const { state, actions } = useSignalConsole();

  const filtered = state.incidents.filter(inc => 
    state.filter === 'ALL' ? true : inc.status === state.filter
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack space="$6" padding="$4">
        
        {/* FILTERS */}
        <XStack space="$2" flexWrap="wrap">
           {['ALL', 'OPEN', 'RESOLVED', 'LEGAL_HOLD'].map((f) => (
             <Button 
               key={f} 
               size="$2" 
               backgroundColor={state.filter === f ? '#00F0FF' : 'rgba(255,255,255,0.05)'}
               onPress={() => actions.setFilter(f as any)}
             >
               <Text color={state.filter === f ? 'black' : 'white'} fontWeight="bold" fontSize="$1">{f}</Text>
             </Button>
           ))}
        </XStack>

        {/* INCIDENT STREAM */}
        <YStack space="$4">
           {filtered.length === 0 ? (
             <View height={200} alignItems="center" justifyContent="center" opacity={0.3}>
                <Text color="white">NO_INCIDENTS_FOUND</Text>
             </View>
           ) : (
             filtered.map(incident => (
               <HubCard 
                 key={incident.id}
                 title={incident.title.toUpperCase()} 
                 icon={<Package size={16} color={incident.type === 'LOST' ? '#FF3B30' : '#34C759'} />}
               >
                 <YStack space="$4">
                    {/* METADATA */}
                    <XStack justifyContent="space-between">
                       <XStack space="$2" alignItems="center">
                          <MapPin size={12} color="white" opacity={0.4} />
                          <Text color="white" opacity={0.6} fontSize="$2">{incident.sector}</Text>
                       </XStack>
                       <View 
                         paddingHorizontal="$2" 
                         paddingVertical="$1" 
                         backgroundColor={incident.status === IncidentStatus.LEGAL_HOLD ? '#FF3B30' : 'rgba(0,240,255,0.1)'} 
                         borderRadius={4}
                       >
                          <Text color={incident.status === IncidentStatus.LEGAL_HOLD ? 'white' : '#00F0FF'} fontSize="10" fontWeight="900">{incident.status}</Text>
                       </View>
                    </XStack>

                    {/* IMAGES */}
                    <XStack space="$2">
                       {incident.images.uris.slice(0, 3).map((uri, idx) => {
                          const assetId = uri.replace('ref://', '');
                          return (
                            <View key={idx} flex={1}>
                               <AssetHydrator assetId={assetId} label={`ASSET_${idx}`} />
                            </View>
                          );
                       })}
                    </XStack>

                    <Text color="white" opacity={0.8} fontSize="$3">{incident.description}</Text>

                    {/* FORENSIC LEDGER PREVIEW */}
                    <YStack backgroundColor="rgba(0,0,0,0.2)" padding="$3" borderRadius={8} space="$2">
                       <Text color="white" opacity={0.3} fontSize="10" fontWeight="bold">CUSTODY_LEDGER_ROOT</Text>
                       {incident.custodyLedger?.slice(-1).map((entry, i) => (
                         <XStack key={i} justifyContent="space-between">
                            <Text color="#00FF96" fontSize="10" fontFamily="monospace">{entry.event}</Text>
                            <Text color="white" opacity={0.4} fontSize="10">{new Date(entry.timestamp).toLocaleTimeString()}</Text>
                         </XStack>
                       ))}
                    </YStack>

                    {/* ADMIN ACTIONS */}
                    <XStack space="$2">
                       {incident.status !== IncidentStatus.RESOLVED && (
                         <Button flex={1} icon={<CheckCircle size={14} color="black"/>} backgroundColor="#00FF96" onPress={() => actions.resolve(incident.id)}>
                            <Text color="black" fontWeight="bold">RESOLVE</Text>
                         </Button>
                       )}
                       
                       {incident.status === IncidentStatus.LEGAL_HOLD ? (
                         <Button flex={1} variant="secondary" icon={<Radar size={14} />} onPress={() => actions.release(incident.id)}>
                            RELEASE_HOLD
                         </Button>
                       ) : (
                         <Button flex={1} icon={<Gavel size={14} color="#FF3B30"/>} backgroundColor="rgba(255,59,48,0.1)" borderColor="#FF3B30" borderWidth={1} onPress={() => actions.hold(incident.id)}>
                            <Text color="#FF3B30" fontWeight="bold">LEGAL_HOLD</Text>
                         </Button>
                       )}
                    </XStack>
                 </YStack>
               </HubCard>
             ))
           )}
        </YStack>
      </YStack>
    </ScrollView>
  );
};
