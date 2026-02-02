import React, { useState, useEffect } from 'react'
import { YStack, XStack, Text, View, Image } from 'tamagui'
import { Camera, Plus, CheckCircle2, Cpu, Scan, Box } from 'lucide-react'
import { LocalBucket } from '../../../services/storage/local_bucket'
import CryptoJS from 'crypto-js'
import { MotiView, AnimatePresence } from 'moti'
import * as Haptics from 'expo-haptics'

/**
 * ASSET_VAULT (V19.1_STABILIZED)
 * Fixes:
 * 1. Removed invalid 'easing' string causing Moti crash.
 * 2. Standardized spacing tokens to prevent text node errors.
 */

const NeuralAsset = ({ uri, pHash, index }: any) => {
  const [status, setStatus] = useState<'SCANNING' | 'LOCKED'>('SCANNING');
  
  useEffect(() => {
    // Simulate AI Processing Time (Scan-Pass duration)
    const timer = setTimeout(() => setStatus('LOCKED'), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotiView 
      from={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 300, delay: index * 100 }}
    >
      <YStack width={110} space="$2" marginBottom="$2">
        {/* IMAGE CONTAINER */}
        <View width={110} height={110} borderRadius={12} overflow="hidden" borderWidth={1} borderColor={status === 'LOCKED' ? '#00FF96' : '#00F0FF'} position="relative" backgroundColor="black">
          <Image source={{ uri }} width="100%" height="100%" opacity={status === 'SCANNING' ? 0.7 : 1} />
          
          {/* KINETIC SCANLINE (Active One-Pass) */}
          {status === 'SCANNING' && (
             <MotiView
               from={{ translateY: -110 }}
               animate={{ translateY: 110 }}
               // [FIX] Removed invalid 'easing: linear' string
               transition={{ type: 'timing', duration: 2000 }} 
               style={{ width: '100%', height: 2, backgroundColor: '#00F0FF', shadowColor: '#00F0FF', shadowRadius: 8, position: 'absolute', zIndex: 10 }}
             />
          )}

          {/* NEURAL OVERLAY (On Lock) */}
          {status === 'LOCKED' && (
            <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 500 }}>
               {/* SIMULATED BOUNDING BOX */}
               <View position="absolute" top={20} left={20} right={20} bottom={20} borderWidth={1} borderColor="rgba(0, 255, 150, 0.5)" borderStyle="dashed" />
               {/* TAG LABEL */}
               <View position="absolute" top={17} left={20} backgroundColor="#00FF96" paddingHorizontal={4} borderRadius={2}>
                 <Text fontSize={6} fontWeight="bold" color="black">CONFIDENCE: 99%</Text>
               </View>
               {/* CORNER MARKERS */}
               <View position="absolute" top={5} left={5} width={4} height={1} backgroundColor="#00FF96" />
               <View position="absolute" top={5} left={5} width={1} height={4} backgroundColor="#00FF96" />
               <View position="absolute" bottom={5} right={5} width={4} height={1} backgroundColor="#00FF96" />
               <View position="absolute" bottom={5} right={5} width={1} height={4} backgroundColor="#00FF96" />
            </MotiView>
          )}
        </View>

        {/* AI TERMINAL LOG */}
        <YStack space="$1"> {/* [FIX] Changed $0.5 to $1 to ensure safe token usage */}
          <XStack justifyContent="space-between">
            <Text fontSize={9} color="white" opacity={0.5} fontFamily="monospace">PHASH:</Text>
            <Text fontSize={9} color={status === 'LOCKED' ? '#00FF96' : 'white'} fontFamily="monospace">{pHash}</Text>
          </XStack>
          <XStack alignItems="center" space="$1">
            <Cpu size={10} color={status === 'LOCKED' ? '#00FF96' : '#00F0FF'} />
            <Text fontSize={9} color={status === 'LOCKED' ? '#00FF96' : '#00F0FF'} opacity={0.8} fontFamily="monospace">
              {status === 'SCANNING' ? 'ANALYZING...' : 'NEURAL_LOCK'}
            </Text>
          </XStack>
        </YStack>
      </YStack>
    </MotiView>
  )
}

export const AssetVault = ({ type, images, onAdd }: any) => {
  const minRequired = type === 'FOUND' ? 2 : 1;
  const isMet = images.length >= minRequired;

  const handleUpload = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const uri = await LocalBucket.uploadImage(file);
        const pHash = CryptoJS.SHA256(uri).toString().substring(0, 8); // Short hash for UI
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onAdd({ uri, pHash });
      }
    };
    input.click();
  };

  return (
    <YStack space="$6">
      <YStack space="$1">
        <Text fontWeight="bold" letterSpacing={1}>UPLOAD VISUAL PROOF</Text>
        <Text fontSize="$1" opacity={0.5}>MIN: {minRequired} FOR {type} SIGNALS</Text>
      </YStack>

      <XStack space="$4" flexWrap="wrap">
        <AnimatePresence>
          {images.map((img: any, i: number) => (
            <NeuralAsset key={img.pHash || i} uri={img.uri} pHash={img.pHash} index={i} />
          ))}
        </AnimatePresence>

        {images.length < 5 && (
          <MotiView
            from={{ opacity: 0.5 }} animate={{ opacity: 1 }}
            style={{ width: 110, height: 110 }}
          >
            <YStack 
              width={110} height={110} borderRadius={12} borderStyle="dashed" borderWidth={2} 
              borderColor="#00F0FF33" justifyContent="center" alignItems="center"
              onPress={handleUpload} cursor="pointer" hoverStyle={{ borderColor: '#00F0FF' }}
            >
              <Plus color="#00F0FF" />
              <Text fontSize="$1" fontWeight="bold" color="#00F0FF" marginTop="$1">ADD</Text>
            </YStack>
          </MotiView>
        )}
      </XStack>

      <MotiView animate={{ opacity: isMet ? 1 : 0.5 }}>
        <YStack backgroundColor="rgba(0, 240, 255, 0.05)" padding="$4" borderRadius={12} borderWidth={1} borderColor="#00F0FF22">
          <XStack space="$3" alignItems="center">
            <CheckCircle2 size={16} color={isMet ? '#00FF96' : 'white'} opacity={isMet ? 1 : 0.3} />
            <Text fontSize="$2" fontWeight="bold" color="white" opacity={isMet ? 1 : 0.4}>
              ASSET_QUOTA_{isMet ? 'MET' : 'PENDING'} ({images.length}/5)
            </Text>
          </XStack>
          {images.length > 0 && (
            <Text fontSize="$1" color="#00F0FF" marginTop="$2" fontFamily="monospace">
              [DIAGNOSTIC] NEURAL_GRID_ACTIVE: {images.length} NODES
            </Text>
          )}
        </YStack>
      </MotiView>
    </YStack>
  )
}
