import React from 'react'
import { YStack, XStack, Text, Spinner } from 'tamagui'
import { ShieldCheck, Check } from 'lucide-react'
import { CyberInput } from '../../../components/atoms/CyberInput'
import { ReportAction } from './ReportAction'
import { MotiView } from 'moti'

interface TrustAnchorProps {
  guaranteeId: string;
  onGuaranteeIdChange: (val: string) => void;
  trustStep: 'IDLE' | 'SEARCHING' | 'VALIDATING' | 'VERIFIED' | 'ERROR';
  onVerify: () => void;
}

export const TrustAnchorStage = ({ guaranteeId, onGuaranteeIdChange, trustStep, onVerify }: TrustAnchorProps) => {
  const guarantorName = guaranteeId ? guaranteeId.split('@')[0].toUpperCase().replace('.', ' ') : 'UNKNOWN_NODE';

  return (
    <YStack space="$6">
      <YStack space="$2">
        <XStack space="$2" alignItems="center" color="#00F0FF">
          <ShieldCheck size={18} color="#00F0FF" />
          <Text fontWeight="bold" letterSpacing={2} color="#00F0FF">TRUST_ANCHOR_PROTOCOL</Text>
        </XStack>
        <Text fontSize="$2" opacity={0.6}>High-value signals require a verified node to vouch for the integrity of this broadcast.</Text>
      </YStack>
      <YStack space="$4">
        <Text fontSize="$1" opacity={0.5} fontWeight="bold">GUARANTOR_IDENTITY (EMAIL / INDEX_NO)</Text>
        <CyberInput 
          placeholder="e.g. k.mensah@gtuc.edu.gh" 
          value={guaranteeId} 
          onChangeText={onGuaranteeIdChange} 
          disabled={trustStep === 'VERIFIED' || trustStep === 'SEARCHING' || trustStep === 'VALIDATING'}
        />
        {trustStep === 'IDLE' && (
          <ReportAction onPress={onVerify} disabled={!guaranteeId}>INITIALIZE_HANDSHAKE</ReportAction>
        )}
        {(trustStep === 'SEARCHING' || trustStep === 'VALIDATING') && (
          <XStack padding="$4" backgroundColor="rgba(0, 240, 255, 0.05)" borderRadius={8} space="$3" alignItems="center">
            <Spinner color="#00F0FF" />
            <Text color="#00F0FF" fontWeight="bold" letterSpacing={1}>{trustStep === 'SEARCHING' ? 'SEARCHING_MESH...' : 'VALIDATING_CAPACITY...'}</Text>
          </XStack>
        )}
        {trustStep === 'VERIFIED' && (
          <MotiView from={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <YStack padding="$4" backgroundColor="rgba(0, 255, 150, 0.05)" borderRadius={8} space="$2" borderWidth={1} borderColor="#00FF96">
               <XStack space="$2" alignItems="center">
                 <Check color="#00FF96" size={16} />
                 <Text color="#00FF96" fontWeight="bold">NODE_VERIFIED: {guarantorName}</Text>
               </XStack>
               <Text fontSize="$1" opacity={0.6} color="white">RANK: ELITE_NODE | CAPACITY: 24/25 Slots</Text>
            </YStack>
          </MotiView>
        )}
      </YStack>
    </YStack>
  )
}
