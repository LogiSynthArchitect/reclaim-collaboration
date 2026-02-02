import React from 'react';
import { YStack, XStack, Text, styled, View } from 'tamagui';
import { Radar } from '@tamagui/lucide-icons';

/**
 * CYBER_HULL V3.2 (STABLE)
 */
export const CyberHull = styled(YStack, {
  name: 'CyberHull',
  backgroundColor: '#050505',
  borderRadius: '$4',
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.06)',
  padding: '$4',
  shadowColor: 'black',
  shadowRadius: 24,
  shadowOffset: { width: 0, height: 12 },
  
  // @ts-ignore
  backdropFilter: 'blur(24px)',
});

/**
 * GHOST_PLACEHOLDER V1.1 (TEXT_NODE_FIX)
 * [FIX] Removed all whitespace text nodes and replaced lowercase <text> with <Text>.
 */
export const GhostPlaceholder = ({ message, icon: Icon }: { message: string, icon: any }) => (
  <YStack 
    flex={1}
    alignItems="center" 
    justifyContent="center" 
    backgroundColor="rgba(255,255,255,0.01)"
    borderRadius="$4"
    borderWidth={1}
    borderColor="rgba(255,255,255,0.03)"
    borderStyle="dashed"
    minHeight={160}
  >
    <View 
      width={48} 
      height={48} 
      borderRadius={24} 
      backgroundColor="rgba(255,255,255,0.02)" 
      alignItems="center" 
      justifyContent="center"
      marginBottom="$3"
    ><Icon size={20} color="white" opacity={0.2} /></View>
    <YStack alignItems="center" space="$1">
       <View opacity={0.4}><HubCard title="STATUS" icon={<Radar size={10} color="white"/>}><View/></HubCard></View>
       <View opacity={0.3}><Text color="white" fontSize={12}>{message}</Text></View>
    </YStack>
  </YStack>
);

interface HubCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const HubCard = ({ title, icon, children, action }: HubCardProps) => {
  return (
    <CyberHull space="$4">
      <XStack justifyContent="space-between" alignItems="center" marginBottom={-4}>
        <XStack space="$2" alignItems="center" opacity={0.9}>
          {icon}
          <Text color="white" fontSize="$2" fontWeight="600" letterSpacing={0.5} textTransform="uppercase">{title}</Text>
        </XStack>
        {action && <View opacity={0.6}>{action}</View>}
      </XStack>
      <YStack>{children}</YStack>
    </CyberHull>
  );
};
