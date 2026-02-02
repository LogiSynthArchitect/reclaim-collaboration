import React from 'react'
import { YStack, XStack, Text, H2, Separator, Spinner } from 'tamagui'
import { MapPin, Database, Cpu } from 'lucide-react'

const Card = ({ title, icon: Icon, children }: any) => (
    <YStack backgroundColor="rgba(255,255,255,0.03)" borderRadius={12} borderWidth={1} borderColor="rgba(255,255,255,0.05)" padding="$4" space="$3">
       <XStack space="$2" alignItems="center" opacity={0.6}>
          <Icon size={14} color="white" />
          <Text fontSize="$1" fontWeight="bold" letterSpacing={1}>{title}</Text>
       </XStack>
       <Separator borderColor="rgba(255,255,255,0.05)" />
       {children}
    </YStack>
 );

 const Row = ({ label, value, highlight }: any) => (
    <XStack justifyContent="space-between">
       <Text fontSize="$2" opacity={0.5}>{label}</Text>
       <Text fontSize="$2" fontWeight="bold" color={highlight ? '#00F0FF' : 'white'}>{value}</Text>
    </XStack>
 );

export const ManifestoStage = ({ state }: { state: any }) => {
  return (
    <YStack space="$4">
       <H2 fontSize="$5" letterSpacing={2} color="white">SIGNAL_MANIFEST</H2>
       
       <Card title="SPATIAL_IDENTITY" icon={MapPin}>
          <Row label="TYPE" value={state.type} highlight />
          <Row label="SECTOR" value={state.sector} />
          <Row label="TIMESTAMP" value={new Date().toLocaleTimeString()} />
       </Card>

       <Card title="ASSET_DNA" icon={Database}>
          <Row label="CATEGORY" value={state.category} />
          {state.brand && <Row label="BRAND" value={state.brand} />}
          {state.model && <Row label="MODEL" value={state.model} />}
          <Text fontSize="$2" opacity={0.7} lineHeight={20} marginTop="$2" fontStyle="italic">"{state.description}"</Text>
       </Card>

       <Card title="GEMINI_INTELLIGENCE" icon={Cpu}>
          {state.aiStats ? (
              <YStack space="$2">
                 <Row label="INTEGRITY_SCORE" value={`${state.aiStats.integrity}%`} highlight />
                 <Text fontSize="$2" color={state.aiStats.integrity > 50 ? "#00FF96" : "#FF3C3C"} opacity={0.8}>
                    {state.aiStats.summary}
                 </Text>
              </YStack>
          ) : (
              <XStack space="$2" alignItems="center">
                 <Spinner size="small" color="#00F0FF" />
                 <Text fontSize="$2" color="#00F0FF">ANALYZING_SIGNAL...</Text>
              </XStack>
          )}
       </Card>
    </YStack>
  );
}
