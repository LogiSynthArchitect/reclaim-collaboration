import React from 'react';
import { YStack, XStack, Text, View, Button } from 'tamagui';
import { User, Edit3, Lightbulb } from 'lucide-react';
import { CyberHull } from '../hub/HubShared';
import { MotiView } from 'moti';

/**
 * IDENTITY_CORE V6.2 (DATA_COMPLIANCE_STRIKE)
 * - Design: Split-pane Digital Identification Card.
 * - Logic: Directly binds to 'user.indexNumber' from backend.
 * - Style: Clean, no development jargon or "Live" status.
 */
export const IdentityCore = ({ user, onTrigger }: any) => {
  return (
    <CyberHull padding={0} overflow="hidden">
      <YStack padding="$4" space="$4">
        
        <XStack space="$4" $sm={{ flexDirection: 'column' }}>
          {/* LEFT: ACCESS PHOTO */}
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
            $sm={{ width: '100%', height: 160 }}
          >
            {/* Identity Scan Animation */}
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
            
            <View 
              padding="$3" 
              backgroundColor="rgba(0, 240, 255, 0.05)" 
              borderRadius={100}
              borderWidth={1}
              borderColor="rgba(0, 240, 255, 0.2)"
            >
              <User size={40} color="#00F0FF" opacity={0.8} />
            </View>
            
            <Text color="white" opacity={0.3} fontSize={9} fontWeight="800" marginTop="$2" letterSpacing={1}>
              ACCESS PHOTO
            </Text>
          </YStack>

          {/* RIGHT: PERSONAL CREDENTIALS */}
          <YStack flex={1} space="$4" justifyContent="center">
            <YStack space="$1">
              <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700">FULL NAME:</Text>
              <Text color="white" fontSize="$5" fontWeight="900" letterSpacing={0.5}>
                {user?.name?.toUpperCase() || 'STUDENT'}
              </Text>
            </YStack>

            <YStack space="$1">
              <Text color="white" opacity={0.4} fontSize="$1" fontWeight="700">INDEX NUMBER:</Text>
              <Text color="#00F0FF" fontSize="$3" fontWeight="700" fontFamily="monospace">
                {user?.indexNumber || 'UNKNOWN'}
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
            • This is your official ID for the campus network.
          </Text>
          <Text color="white" opacity={0.5} fontSize={11} fontWeight="500">
            • Keep your details accurate to ensure smooth verification.
          </Text>
        </YStack>

        {/* Precision Action Button */}
        <Button 
          height={40}
          backgroundColor="rgba(255,255,255,0.05)"
          borderWidth={1}
          borderColor="rgba(255,255,255,0.1)"
          onPress={() => onTrigger({ type: 'IDENTITY_UPDATE', payload: user })}
          pressStyle={{ scale: 0.98, backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          <XStack space="$2" alignItems="center">
            <Edit3 size={14} color="white" opacity={0.6} />
            <Text color="white" fontWeight="800" fontSize="$2" letterSpacing={1}>UPDATE INFORMATION</Text>
          </XStack>
        </Button>
      </YStack>
    </CyberHull>
  );
};
