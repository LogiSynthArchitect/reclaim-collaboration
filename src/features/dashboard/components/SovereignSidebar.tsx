import React from 'react'
import { YStack, Text, View } from 'tamagui'
import { Activity, User, ShieldCheck } from 'lucide-react'

/**
 * SOVEREIGN_SIDEBAR V3.2 (COMPACT_CONTROL)
 * Optimized for 90px narrow width.
 */
export const SovereignSidebar = ({ active, onNavigate }: any) => {
  const NavItem = ({ icon: Icon, label, id }: any) => {
    const isActive = active === id;
    return (
      <View 
        onPress={() => onNavigate(id)}
        paddingVertical="$5"
        paddingHorizontal="$2"
        backgroundColor={isActive ? "rgba(0, 240, 255, 0.08)" : "transparent"}
        borderLeftWidth={3}
        borderColor={isActive ? "#00F0FF" : "transparent"}
        cursor="pointer"
        alignItems="center"
        justifyContent="center"
        hoverStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
        pressStyle={{ scale: 0.95, opacity: 0.8 }}
      >
        <YStack space="$2" alignItems="center">
          <Icon 
            size={22} 
            color={isActive ? "#00F0FF" : "white"} 
            opacity={isActive ? 1 : 0.4} 
          />
          <Text 
            fontSize="$1" 
            fontWeight="bold" 
            color="white" 
            opacity={isActive ? 1 : 0.4}
            textAlign="center"
            letterSpacing={0.5}
          >
            {label}
          </Text>
        </YStack>
      </View>
    );
  };

  return (
    <YStack flex={1} height="100%" backgroundColor="#0a0a0a" paddingTop="$4">
      <NavItem icon={Activity} label="HUB" id="HUB" />
      <NavItem icon={ShieldCheck} label="TRUST" id="TRUST" />
      <NavItem icon={User} label="PROFILE" id="PROFILE" />
    </YStack>
  );
}
