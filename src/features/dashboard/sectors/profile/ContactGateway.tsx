import React, { useState, useEffect } from 'react';
import { YStack, XStack, Text, View, Button, Circle, Image } from 'tamagui';
import { Smartphone, Camera, Edit3, Lightbulb } from 'lucide-react';
import { CyberHull } from '../hub/HubShared';
import { AssetRepo } from '../../../../infra/persistence/repository';
import { MotiView } from 'moti';

/**
 * CONTACT_GATEWAY V6.1 (CLEAN_STRIKE)
 * - Removed: "SECURE_GATEWAY // CONTACT_UPLINK" header.
 * - Removed: "ENCRYPTED" status indicator and pulse.
 * - Preservation: Maintained split-pane architecture and guidance layer.
 */
export const ContactGateway = ({ user, onTrigger }: any) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const isPending = user?.identityState === 'PENDING_REVIEW';

  useEffect(() => {
    let active = true;
    if (user?.profileAssetId) {
      AssetRepo.getById(user.profileAssetId).then(a => { 
        if (active && a) setPhoto(a.data); 
      });
    } else { 
      setPhoto(null); 
    }
    return () => { active = false; };
  }, [user?.profileAssetId]);

  return (
    <CyberHull padding={0} overflow="hidden">
      <YStack padding="$4" space="$4">
        
        <XStack space="$4" $sm={{ flexDirection: 'column' }}>
          {/* LEFT: MOBILE NODE / PHOTO */}
          <YStack 
            width={120} 
            height={140} 
            backgroundColor="rgba(255,255,255,0.02)" 
            borderRadius="$4" 
            borderWidth={1} 
            borderColor="rgba(255,255,255,0.05)"
            alignItems="center"
            justifyContent="center"
            position="relative"
            overflow="hidden"
            onPress={() => onTrigger({ type: 'ASSET_SYNC', description: 'Upload a clear photo of yourself.' })}
            cursor="pointer"
            $sm={{ width: '100%', height: 160 }}
          >
            {/* Asset Integrity Animation */}
            <MotiView
              from={{ translateY: -20, opacity: 0 }}
              animate={{ translateY: 120, opacity: 0.4 }}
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
            
            <Circle 
              size={60} 
              backgroundColor="black" 
              overflow="hidden" 
              borderWidth={1} 
              borderColor="#00F0FF33"
            >
              {photo ? (
                <Image source={{ uri: photo }} width="100%" height="100%" />
              ) : (
                <Camera size={24} color="#00F0FF" opacity={0.5} />
              )}
            </Circle>
            
            <Text color="white" opacity={0.3} fontSize={9} fontWeight="800" marginTop="$2" letterSpacing={1}>
              ACCESS PHOTO
            </Text>
          </YStack>

          {/* RIGHT: CONTACT DETAILS */}
          <YStack flex={1} space="$4" justifyContent="center">
            <YStack space="$1">
              <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700">PHONE NUMBER:</Text>
              <Text color="white" fontSize="$5" fontWeight="900" letterSpacing={0.5} fontFamily="monospace">
                {user?.phoneNumber || 'NOT SET'}
              </Text>
            </YStack>

            <YStack space="$1">
              <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700">PHOTO STATUS:</Text>
              <Text color="#00F0FF" fontSize="$3" fontWeight="700">
                {photo ? 'VERIFIED ASSET' : 'WAITING FOR UPLOAD'}
              </Text>
            </YStack>
          </YStack>
        </XStack>

        {/* Tactical Guidance */}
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
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • Your phone is used for secure identity verification.
          </Text>
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • A clear photo ensures faster trust matching in the network.
          </Text>
        </YStack>

        {/* Precision Action Button */}
        <Button 
          height={40}
          backgroundColor="rgba(255,255,255,0.05)"
          borderWidth={1}
          borderColor="rgba(255,255,255,0.1)"
          disabled={isPending}
          onPress={() => onTrigger({ type: 'CONTACT_SYNC', description: 'Update your contact number.', initialValue: user?.phoneNumber || '' })}
          pressStyle={{ scale: 0.98, backgroundColor: 'rgba(255,255,255,0.1)' }}
          opacity={isPending ? 0.5 : 1}
        >
          <XStack space="$2" alignItems="center">
            <Smartphone size={14} color="white" opacity={0.6} />
            <Text color="white" fontWeight="800" fontSize="$2" letterSpacing={1}>
              {isPending ? 'SYNCING DATA...' : 'SYNC CONTACT DATA'}
            </Text>
          </XStack>
        </Button>
      </YStack>
    </CyberHull>
  );
};
