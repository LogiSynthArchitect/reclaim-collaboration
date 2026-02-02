import React from 'react';
import { YStack, XStack, Text, Button, ScrollView, View } from 'tamagui';
import { ShieldCheck, UserX, UserCheck, RefreshCcw } from 'lucide-react';
import { CyberHull, HubCard } from '../../dashboard/sectors/hub/HubShared';
import { useIdentityRegistry } from '../hooks/useIdentityRegistry';
import { AssetHydrator } from '../components/AssetHydrator';

export const IdentityRegistrySector = () => {
  const { state, actions } = useIdentityRegistry();

  const StatBlock = ({ label, value, color }: any) => (
    <YStack flex={1} padding="$3" backgroundColor="rgba(255,255,255,0.02)" borderRadius={8} alignItems="center">
      <Text fontSize="$1" color="white" opacity={0.5} marginBottom="$1">{label}</Text>
      <Text fontSize="$5" fontWeight="900" color={color}>{value}</Text>
    </YStack>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack space="$6" padding="$4">
        
        {/* OVERVIEW STATS */}
        <CyberHull padding="$4">
           <XStack space="$3">
              <StatBlock label="VERIFIED" value={state.stats.verified} color="#00FF96" />
              <StatBlock label="PENDING" value={state.stats.pending} color="#00F0FF" />
              <StatBlock label="FLAGGED" value={state.stats.flagged} color="#FF3B30" />
           </XStack>
        </CyberHull>

        {/* VERIFICATION QUEUE */}
        <HubCard title="VERIFICATION_QUEUE" icon={<ShieldCheck size={16} color="#00F0FF" />}>
           {state.pendingUsers.length === 0 ? (
             <YStack height={200} alignItems="center" justifyContent="center" opacity={0.3}>
                <Text color="white">NO_PENDING_REVIEWS</Text>
                <Button icon={RefreshCcw} marginTop="$4" variant="secondary" onPress={actions.refresh}>REFRESH</Button>
             </YStack>
           ) : (
             <YStack space="$6">
                {state.pendingUsers.map(user => (
                  <CyberHull key={user.id} backgroundColor="rgba(255,255,255,0.01)" borderColor="rgba(255,255,255,0.05)">
                    <YStack space="$4">
                      {/* USER INFO */}
                      <XStack justifyContent="space-between" alignItems="center">
                        <YStack>
                           <Text color="white" fontSize="$4" fontWeight="bold">{user.name}</Text>
                           <Text color="white" opacity={0.5} fontSize="$2" fontFamily="monospace">{user.indexNumber}</Text>
                        </YStack>
                        <Text color="#00F0FF" fontSize="$1" fontWeight="bold">UID: {user.id.slice(0, 8)}</Text>
                      </XStack>

                      {/* ASSETS */}
                      <XStack space="$4" $sm={{ flexDirection: 'column' }}>
                         <View flex={1}>
                            <AssetHydrator assetId={user.profileAssetId || ''} label="CREDENTIAL_ASSET" />
                         </View>
                      </XStack>

                      {/* ACTION BAR */}
                      <XStack space="$3">
                         <Button 
                           flex={1} 
                           backgroundColor="#00FF96" 
                           icon={<UserCheck color="black" size={16} />}
                           onPress={() => actions.verify(user.id)}
                           disabled={state.isProcessing}
                         >
                           <Text color="black" fontWeight="bold">APPROVE_IDENTITY</Text>
                         </Button>
                         <Button 
                           flex={0.5} 
                           backgroundColor="rgba(255,59,48,0.1)" 
                           borderColor="#FF3B30" 
                           borderWidth={1}
                           icon={<UserX color="#FF3B30" size={16} />}
                           onPress={() => actions.flag(user.id)}
                           disabled={state.isProcessing}
                         >
                           <Text color="#FF3B30" fontWeight="bold">REJECT</Text>
                         </Button>
                      </XStack>
                    </YStack>
                  </CyberHull>
                ))}
             </YStack>
           )}
        </HubCard>
      </YStack>
    </ScrollView>
  );
};
