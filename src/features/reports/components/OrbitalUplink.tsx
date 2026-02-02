import React from 'react'
import { YStack, View, Circle, H2, Text } from 'tamagui'
import { Activity, Zap, CheckCircle2 } from 'lucide-react'
import { MotiView } from 'moti'

export const OrbitalUplink = ({ progress }: { progress: number }) => (
  <YStack position="absolute" top={0} left={0} right={0} bottom={0} backgroundColor="#050505" zIndex={9999} justifyContent="center" alignItems="center" animation="quick">
    <View position="absolute" opacity={0.3} top={0} left={0} right={0} bottom={0}>
       <Activity size={400} color="#00F0FF" opacity={0.05} />
    </View>

    {/* The Orbital Ring */}
    <View width={200} height={200} justifyContent="center" alignItems="center">
       <Circle size={200} borderWidth={1} borderColor="rgba(255,255,255,0.1)" position="absolute" />
       
       <MotiView from={{ rotate: '0deg' }} animate={{ rotate: '360deg' }} transition={{ loop: true, duration: 4000, type: 'timing' }}>
          <Circle size={200} borderWidth={2} borderColor="transparent" borderTopColor="#00F0FF" position="absolute" />
       </MotiView>

       <MotiView from={{ scale: 0.8, opacity: 0.5 }} animate={{ scale: 1, opacity: 1 }} transition={{ loop: true, type: 'timing', duration: 1000 }}>
          <Circle size={140} backgroundColor="rgba(0, 240, 255, 0.1)" />
       </MotiView>

       {progress < 100 ? <Zap size={40} color="#00F0FF" fill="black" /> : <CheckCircle2 size={60} color="#00FF96" />}
    </View>

    <YStack space="$2" alignItems="center" marginTop="$8">
      <H2 color="white" fontSize="$6" letterSpacing={4}>{progress < 100 ? 'BROADCASTING' : 'COMPLETE'}</H2>
      <Text color="#00F0FF" fontFamily="monospace" letterSpacing={2}>{progress}% UPLOADED</Text>
    </YStack>
  </YStack>
);
