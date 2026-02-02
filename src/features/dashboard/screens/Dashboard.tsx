import React, { useState } from 'react'
import { YStack, Text, XStack, ScrollView, H3, H4, View, Spinner, Button } from 'tamagui'
import { useDashboard } from '../hooks/useDashboard'
import { useLocation } from 'wouter'
import { Zap, ShieldAlert, Plus, Lock, ChevronRight } from 'lucide-react'
import { CyberButton } from '../../../components/atoms/CyberButton'
import { ResolutionConsole } from '../components/ResolutionConsole' // NEW IMPORT

/**
 * DASHBOARD V18.0 (OMEGA_INTEGRATION)
 * Upgrade: Replaced Placeholder with ResolutionConsole.
 */
export const Dashboard = () => {
  const { state, actions } = useDashboard();
  const [_, setLocation] = useLocation();
  const [selectedIncident, setSelectedIncident] = useState<any>(null);

  if (state.isLoading) return (
    <YStack flex={1} backgroundColor="$background" justifyContent="center" alignItems="center">
      <Spinner size="large" color="$primary" />
      <Text marginTop="$4" letterSpacing={2} opacity={0.5}>SYNCHRONIZING_MESH...</Text>
    </YStack>
  );

  return (
    <YStack flex={1} backgroundColor="$background">
      {/* HEADER: ADAPTIVE HEIGHT */}
      <XStack 
        padding="$4" backgroundColor="$backgroundStrong" borderBottomWidth={1} 
        borderColor="$borderColor" justifyContent="space-between" alignItems="center"
        flexWrap="wrap"
      >
        <XStack space="$2" alignItems="center">
          <Zap size={20} color="#00F0FF" />
          <H4 letterSpacing={4} $sm={{ fontSize: '$3' }}>RECLAIM_CUSTODIAN</H4>
        </XStack>
        
        <XStack space="$4" alignItems="center" $sm={{ marginTop: '$2', width: '100%', justifyContent: 'space-between' }}>
          <CyberButton 
            btnSize="small" // Updated prop name
            onPress={() => setLocation('/report')}
            paddingHorizontal="$4"
            $sm={{ flex: 1 }}
          >
            <Plus size={16} />
            <Text marginLeft="$2" fontSize="$2">REPORT_INCIDENT</Text>
          </CyberButton>
          
          <XStack space="$4" display="none" $gtSm={{ display: 'flex' }}>
            <StatMini label="MESH" value={state.stats.active} />
            <StatMini label="LATENCY" value={`${state.stats.latency}ms`} />
          </XStack>
        </XStack>
      </XStack>

      {/* MOBILE TAB NAV */}
      <XStack $gtSm={{ display: 'none' }} borderBottomWidth={1} borderColor="$borderColor" backgroundColor="$backgroundStrong">
        {['VAULT', 'WATCHLIST', 'RESOLUTION'].map((t: any) => (
          <Button 
            key={t} flex={1} borderRadius={0} backgroundColor="transparent"
            borderBottomWidth={state.view === t ? 2 : 0} borderBottomColor="$primary"
            onPress={() => state.setView(t)}
          >
            <Text fontSize="$1" fontWeight="bold" color={state.view === t ? "$primary" : "$color"}>{t}</Text>
          </Button>
        ))}
      </XStack>

      {/* MAIN CONTENT AREA */}
      <XStack flex={1} overflow="hidden">
        {/* VAULT PANE */}
        <YStack 
          flex={1} display={state.view === 'VAULT' ? 'flex' : 'none'} 
          $gtSm={{ display: 'flex', borderRightWidth: 1, borderColor: '$borderColor' }}
          padding="$4"
        >
          <H3 fontSize="$4" letterSpacing={2} marginBottom="$4">INCIDENT_VAULT</H3>
          <ScrollView showsVerticalScrollIndicator={false}>
            <YStack space="$2" paddingBottom="$10">
              {state.incidents.length === 0 ? (
                <Text opacity={0.3} textAlign="center" marginTop="$10">VAULT_EMPTY</Text>
              ) : (
                state.incidents.map(inc => (
                  <IncidentCard 
                    key={inc.id} 
                    data={inc} 
                    isActive={selectedIncident?.id === inc.id}
                    onPress={() => {
                       setSelectedIncident(inc);
                       state.setView('RESOLUTION');
                    }}
                  />
                ))
              )}
            </YStack>
          </ScrollView>
        </YStack>

        {/* RESOLUTION PANE (Omega Upgrade) */}
        <YStack 
          flex={1.5} display={state.view === 'RESOLUTION' ? 'flex' : 'none'} 
          $gtSm={{ display: 'flex' }}
          padding="$4" backgroundColor="$backgroundStrong"
        >
          <H3 fontSize="$4" letterSpacing={2} marginBottom="$4">RESOLUTION_CENTER</H3>
          <ResolutionConsole 
            incident={selectedIncident} 
            onComplete={() => {
              setSelectedIncident(null);
              actions.refresh();
            }} 
          />
        </YStack>

        {/* SURVEILLANCE PANE */}
        <YStack 
          flex={0.8} display={state.view === 'WATCHLIST' ? 'flex' : 'none'} 
          $gtSm={{ display: 'flex', borderLeftWidth: 1, borderColor: '$borderColor' }}
          padding="$4"
        >
          <H3 fontSize="$4" letterSpacing={2} marginBottom="$4">SURVEILLANCE_HUB</H3>
          <ScrollView>
            <YStack space="$3">
              {state.watchlist.length === 0 ? (
                <Text opacity={0.3} textAlign="center" marginTop="$10">NO_THREATS_DETECTED</Text>
              ) : (
                state.watchlist.map(u => <WatchlistCard key={u.userId} data={u} />)
              )}
            </YStack>
          </ScrollView>
        </YStack>
      </XStack>
    </YStack>
  );
};

const StatMini = ({ label, value }: any) => (
  <XStack space="$2">
    <Text fontSize="$1" opacity={0.5}>{label}:</Text>
    <Text fontSize="$1" fontWeight="bold" color="$primary">{value}</Text>
  </XStack>
);

const IncidentCard = ({ data, isActive, onPress }: any) => (
  <YStack 
    padding="$3" 
    backgroundColor={isActive ? 'rgba(0, 240, 255, 0.1)' : '$background'} 
    borderWidth={1} 
    borderColor={isActive ? '$primary' : '$borderColor'}
    onPress={onPress}
    cursor="pointer"
    hoverStyle={{ borderColor: '$primary' }}
  >
    <XStack justifyContent="space-between" alignItems="center">
      <Text fontSize="$1" fontWeight="bold" color="$primary">#{data.id.slice(-4).toUpperCase()}</Text>
      <View paddingHorizontal="$2" backgroundColor="$backgroundSoft">
        <Text fontSize="$1" opacity={0.6}>{data.category}</Text>
      </View>
    </XStack>
    <Text fontSize="$2" marginTop="$2" numberOfLines={2}>{data.description}</Text>
    <XStack marginTop="$2" justifyContent="space-between" alignItems="center">
      <Text fontSize="$1" color={data.status === 'MATCHED' ? '$success' : '$color'} opacity={0.6}>[{data.status}]</Text>
      <ChevronRight size={14} opacity={0.4} />
    </XStack>
  </YStack>
);

const WatchlistCard = ({ data }: any) => (
  <YStack padding="$3" backgroundColor="rgba(255, 0, 60, 0.05)" borderWidth={1} borderColor="$destructive">
    <XStack space="$2" alignItems="center">
      <ShieldAlert size={14} color="$destructive" />
      <Text fontSize="$2" fontWeight="bold">{data.userId.slice(0, 8)}</Text>
    </XStack>
    <Text fontSize="$1" opacity={0.6} marginTop="$1">{data.status}</Text>
  </YStack>
);
