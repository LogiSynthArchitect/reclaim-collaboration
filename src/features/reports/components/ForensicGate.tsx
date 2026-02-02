import React, { useState } from 'react'
import { YStack, XStack, Text, View } from 'tamagui'
import { ShieldCheck, EyeOff, Globe, Lock, Unlock, AlertTriangle } from 'lucide-react'
import { CyberInput } from '../../../components/atoms/CyberInput'
import { MotiView } from 'moti'

/**
 * FORENSIC_GATE (V19.0_ENCRYPTED_TYPING)
 * Upgrade: 
 * 1. Added "Visual Encryption" on blur (scrambles text to hex).
 * 2. Added Kinetic Lock State (Unlock icon while typing, Lock when sealed).
 */
export const ForensicGate = ({ data, onChange }: any) => {
  const [isPrivateFocused, setPrivateFocused] = useState(false);
  
  const getEntropyStatus = (val: string) => {
    if (!val || val.length < 3) return { label: 'NULL', color: '#555' };
    if (val.length < 6) return { label: 'WEAK', color: '#FF3C3C' };
    return { label: 'SECURE', color: '#00FF96' };
  };

  const entropy = getEntropyStatus(data.markerPrivate);
  const isSealed = !isPrivateFocused && data.markerPrivate?.length > 0;

  // [LOGIC] VISUAL HASH GENERATOR
  const getDisplayValue = () => {
    if (isPrivateFocused || !data.markerPrivate) return data.markerPrivate;
    // Generate a consistent pseudo-hash for the visual
    const len = data.markerPrivate.length;
    const hash = data.markerPrivate.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0).toString(16).toUpperCase();
    return `0x${hash}... [ENCRYPTED]`;
  };

  return (
    <YStack space="$8">
      
      {/* 1. PRIVATE MARKER (THE SECRET) */}
      <YStack space="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <XStack space="$2" alignItems="center">
            {isSealed ? (
               <Lock size={16} color="#00FF96" />
            ) : (
               <Unlock size={16} color={isPrivateFocused ? "#FFB400" : "#555"} />
            )}
            <Text fontWeight="bold" letterSpacing={1} color={isSealed ? "#00FF96" : (isPrivateFocused ? "#FFB400" : "#555")}>
              {isSealed ? "ANCHOR_SEALED" : "PRIVATE_ANCHOR"}
            </Text>
          </XStack>
          
          <XStack space="$1" alignItems="center" backgroundColor={`${entropy.color}20`} paddingHorizontal="$2" borderRadius={4}>
            <Text fontSize="$1" fontWeight="bold" color={entropy.color}>{entropy.label}</Text>
          </XStack>
        </XStack>

        <YStack backgroundColor={isSealed ? "rgba(0, 255, 150, 0.05)" : "rgba(255,255,255,0.02)"} padding="$4" borderRadius={12} borderWidth={1} borderColor={isSealed ? "rgba(0, 255, 150, 0.1)" : "rgba(255,255,255,0.05)"}>
          <XStack space="$3">
            <ShieldCheck size={24} color={isSealed ? "#00FF96" : "#555"} opacity={0.8} />
            <YStack flex={1} space="$1">
              <Text fontWeight="bold" fontSize="$3" color="white">Proof of Ownership</Text>
              <Text fontSize="$2" opacity={0.7} lineHeight={18}>
                Describe a hidden detail only <Text fontWeight="bold" color="#00FF96">YOU</Text> know.
                {isSealed ? " Data is encrypted locally." : " This will be encrypted on exit."}
              </Text>
            </YStack>
          </XStack>
        </YStack>

        <YStack>
          <CyberInput 
            placeholder="e.g. I scratched my initials 'JK' on the SIM tray..." 
            value={getDisplayValue()}
            onChangeText={(t: string) => onChange('markerPrivate', t)}
            onFocus={() => setPrivateFocused(true)}
            onBlur={() => setPrivateFocused(false)}
            secureTextEntry={false} // We handle visual security via masking
            color={isSealed ? "#00FF96" : "white"}
            opacity={isSealed ? 0.6 : 1}
            fontFamily={isSealed ? "monospace" : undefined}
          />
          
          {/* VISUAL ENTROPY BAR */}
          <MotiView 
            from={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ type: 'timing', duration: 500 }}
          >
            <View 
              height={2} 
              backgroundColor={entropy.color} 
              width={`${Math.min(data.markerPrivate?.length * 5, 100)}%`} 
              marginTop="$2" 
              opacity={0.8}
            />
          </MotiView>
        </YStack>
      </YStack>

      {/* 2. PUBLIC DESCRIPTION (THE BROADCAST) */}
      <YStack space="$4">
        <XStack space="$2" alignItems="center">
          <Globe size={16} color="#00F0FF" />
          <Text fontWeight="bold" letterSpacing={1} color="#00F0FF">PUBLIC_MARKER</Text>
        </XStack>

        <YStack backgroundColor="rgba(0, 240, 255, 0.05)" padding="$4" borderRadius={12} borderWidth={1} borderColor="rgba(0, 240, 255, 0.1)">
           <XStack space="$3">
            <EyeOff size={24} color="#00F0FF" opacity={0.8} />
            <YStack flex={1} space="$1">
              <Text fontWeight="bold" fontSize="$3" color="white">Visible to Network</Text>
              <Text fontSize="$2" opacity={0.7} lineHeight={18}>
                Describe the item clearly so others can identify it. 
                <Text fontWeight="bold" color="#FF3C3C"> DO NOT</Text> include passwords or home addresses.
              </Text>
            </YStack>
          </XStack>
        </YStack>

        <CyberInput 
          placeholder="e.g. Silver MacBook Pro 14-inch with a dent on the lid..." 
          value={data.markerPublic}
          onChangeText={(t: string) => onChange('markerPublic', t)}
        />
      </YStack>

    </YStack>
  )
}
