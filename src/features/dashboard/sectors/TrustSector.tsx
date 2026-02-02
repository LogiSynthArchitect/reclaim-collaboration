import React, { useEffect } from 'react';
import { YStack, XStack, ScrollView, Text, View, Button, AnimatePresence, Progress } from 'tamagui';
import { Shield, CheckCircle, AlertTriangle, Lock, ShieldCheck, Lightbulb } from '@tamagui/lucide-icons';
import { CyberHull, HubCard } from './hub/HubShared';
import { useTrustSector } from '../hooks/useTrustSector';
import { MotiView } from 'moti';

/**
 * TRUST_SECTOR V4.2 (TACTICAL_GUIDANCE)
 * - Design: Integrated guidance tips for intuitive navigation.
 * - Logic: Total removal of technical jargon in user-facing tips.
 * - Performance: Lightweight Moti transitions for smooth UI entry.
 */
export const TrustSector = () => {
  const { state, actions } = useTrustSector();

  useEffect(() => {
    const start = performance.now();
    console.log('[SYSTEM] Trust Sector Guidance Active.');
    return () => {
      const end = performance.now();
      console.log(`[SYSTEM] Trust Session Terminated. Duration: ${(end - start).toFixed(2)}ms`);
    };
  }, []);

  const GuidanceTip = ({ tips }: { tips: string[] }) => (
    <MotiView
      from={{ opacity: 0, translateY: 5 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500 }}
    >
      <YStack 
        padding="$3" 
        backgroundColor="rgba(0, 240, 255, 0.03)" 
        borderRadius="$3" 
        borderWidth={1} 
        borderColor="rgba(0, 240, 255, 0.1)"
        space="$1.5"
      >
        <XStack space="$2" alignItems="center" marginBottom="$1">
          <Lightbulb size={12} color="#00F0FF" />
          <Text color="#00F0FF" fontSize={10} fontWeight="900" letterSpacing={1}>GUIDANCE</Text>
        </XStack>
        {tips.map((tip, i) => (
          <Text key={i} color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • {tip}
          </Text>
        ))}
      </YStack>
    </MotiView>
  );

  const StandingMonitor = () => (
    <CyberHull padding={0} overflow="hidden">
      <YStack padding="$4" space="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <Text color="#00F0FF" fontSize="$2" fontWeight="900" letterSpacing={1}>
            ACCOUNT STATUS
          </Text>
          <MotiView
            from={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 2000, loop: true }}
          >
            <Text color="white" opacity={0.5} fontSize={10} fontWeight="700">LIVE</Text>
          </MotiView>
        </XStack>

        <XStack space="$4" $sm={{ flexDirection: 'column' }}>
          {/* LEFT: MEMBER STATUS */}
          <YStack 
            flex={1} 
            padding="$4" 
            backgroundColor="rgba(255,255,255,0.02)" 
            borderRadius="$4" 
            borderWidth={1} 
            borderColor="rgba(255,255,255,0.05)"
            position="relative"
            overflow="hidden"
          >
            <MotiView
              from={{ translateY: -20, opacity: 0 }}
              animate={{ translateY: 100, opacity: 0.5 }}
              transition={{ type: 'timing', duration: 4000, loop: true }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: '#00F0FF',
                zIndex: 1,
              }}
            />
            <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700" marginBottom="$1">Your Level:</Text>
            <Text color="#00F0FF" fontSize="$7" fontWeight="900" letterSpacing={0.5}>
              {state.trustTier === 'NEW_NODE' ? 'Verified' : state.trustTier}
            </Text>
            <YStack marginTop="$3" space="$1">
              <XStack space="$2" alignItems="center">
                <ShieldCheck size={12} color="#34C759" />
                <Text color="white" opacity={0.6} fontSize="$1" fontWeight="600">Identity Confirmed</Text>
              </XStack>
              <Text color="white" opacity={0.3} fontSize="$1" fontWeight="600">Safe Access</Text>
            </YStack>
          </YStack>

          {/* RIGHT: POINTS SUMMARY */}
          <YStack flex={1.5} space="$4" justifyContent="center">
            <YStack space="$2">
              <XStack justifyContent="space-between">
                <Text color="white" fontSize="$1" fontWeight="800" opacity={0.6}>Total Points</Text>
                <Text color="white" fontSize="$1" fontWeight="900">{state.reputation} PTS</Text>
              </XStack>
              <Progress value={Math.min(state.reputation / 10, 100)} size="$1" backgroundColor="rgba(255,255,255,0.05)">
                <Progress.Indicator backgroundColor="#00F0FF" />
              </Progress>
            </YStack>
            <YStack space="$2">
              <XStack justifyContent="space-between">
                <XStack space="$1.5" alignItems="center">
                  <Lock size={10} color="#BF5AF2" />
                  <Text color="white" fontSize="$1" fontWeight="800" opacity={0.6}>Locked Points</Text>
                </XStack>
                <Text color="white" fontSize="$1" fontWeight="900">{state.escrowed}</Text>
              </XStack>
              <Progress value={Math.min(state.escrowed / 5, 100)} size="$1" backgroundColor="rgba(255,255,255,0.05)">
                <Progress.Indicator backgroundColor="#BF5AF2" />
              </Progress>
            </YStack>
          </YStack>
        </XStack>

        <GuidanceTip tips={[
          "Points measure your honesty. High points make your reports a priority.",
          "Locked points are temporary pledges you make when helping others."
        ]} />

        <Text color="white" opacity={0.3} fontSize={10} fontWeight="600">
          {">> "}Your account is up to date and secure.
        </Text>
      </YStack>
    </CyberHull>
  );

  const RequestsPlaceholder = () => (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$8" space="$6">
      <View width={100} height={100} alignItems="center" justifyContent="center">
         {[1, 1.5, 2].map((scale, i) => (
           <MotiView
             key={i}
             from={{ opacity: 0.1, scale: 0.8 }}
             animate={{ opacity: 0, scale }}
             transition={{ type: 'timing', duration: 3000, loop: true, delay: i * 1000 }}
             style={{
               position: 'absolute',
               width: 50,
               height: 50,
               borderRadius: 25,
               borderWidth: 1,
               borderColor: '#00F0FF',
             }}
           />
         ))}
         <View 
           backgroundColor="rgba(0, 240, 255, 0.1)" 
           padding="$4" 
           borderRadius={100} 
           borderWidth={1} 
           borderColor="rgba(0, 240, 255, 0.3)"
         >
            <Shield size={28} color="#00F0FF" />
         </View>
      </View>
      <YStack alignItems="center" space="$2">
         <Text color="white" fontSize="$4" fontWeight="800" letterSpacing={1}>No New Requests</Text>
         <Text color="white" opacity={0.4} fontSize="$2" textAlign="center">
           Everything looks quiet in your area right now.{"\n"}Check back later for new updates.
         </Text>
      </YStack>
    </YStack>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
      <YStack space="$6" padding="$4">
        
        {/* 1. ACCOUNT MONITOR */}
        <StandingMonitor />

        {/* 2. ALERTS */}
        <AnimatePresence>
          {state.error && (
             <CyberHull backgroundColor="rgba(255, 59, 48, 0.15)" borderColor="#FF3B30" padding="$3">
                <XStack space="$3" alignItems="center">
                   <AlertTriangle size={18} color="#FF3B30" />
                   <Text color="#FF3B30" fontWeight="800" fontSize="$2">Error: {state.error}</Text>
                </XStack>
             </CyberHull>
          )}
          {state.success && (
             <CyberHull backgroundColor="rgba(52, 199, 89, 0.15)" borderColor="#34C759" padding="$3">
                <XStack space="$3" alignItems="center">
                   <CheckCircle size={18} color="#34C759" />
                   <Text color="#34C759" fontWeight="800" fontSize="$2">Success: Activity Confirmed</Text>
                </XStack>
             </CyberHull>
          )}
        </AnimatePresence>

        {/* 3. REQUEST LIST */}
        <HubCard title="Requests for You" icon={<Shield size={16} color="#00F0FF" />}>
           <YStack minHeight={350} space="$4">
            <GuidanceTip tips={[
              "Verify these reports to help neighbors recover their lost items.",
              "You earn reputation points for every correct confirmation you make."
            ]} />

            {state.vouchRequests.length === 0 ? (
              <RequestsPlaceholder />
            ) : (
              <YStack space="$4" paddingVertical="$2">
                {state.vouchRequests.map(req => (
                  <YStack 
                    key={req.id} 
                    padding="$4" 
                    backgroundColor="rgba(255,255,255,0.03)" 
                    borderRadius="$4" 
                    borderWidth={1}
                    borderColor="rgba(255,255,255,0.06)"
                  >
                    <XStack justifyContent="space-between" marginBottom="$3">
                      <YStack space="$1">
                        <Text color="white" fontWeight="800" fontSize="$4">{req.title.toUpperCase()}</Text>
                        <Text color="white" opacity={0.4} fontSize="$1" fontWeight="600">{req.sector?.replace(/_/g, ' ') || 'Local Area'}</Text>
                      </YStack>
                      <View paddingHorizontal="$3" paddingVertical="$1" backgroundColor="rgba(0, 240, 255, 0.1)" borderRadius="$100" height={24} justifyContent="center">
                        <Text color="#00F0FF" fontSize="$1" fontWeight="900">20 PTS</Text>
                      </View>
                    </XStack>

                    <Button 
                      height={40}
                      backgroundColor={state.isProcessing ? 'rgba(255,255,255,0.1)' : '#00F0FF'} 
                      disabled={state.isProcessing}
                      onPress={() => actions.vouchForIncident(req.id)}
                      pressStyle={{ scale: 0.98, opacity: 0.9 }}
                    >
                      <Text color="black" fontWeight="900" letterSpacing={1}>
                        {state.isProcessing ? 'Confirming...' : 'Confirm'}
                      </Text>
                    </Button>
                  </YStack>
                ))}
              </YStack>
            )}
           </YStack>
        </HubCard>

      </YStack>
    </ScrollView>
  );
};
