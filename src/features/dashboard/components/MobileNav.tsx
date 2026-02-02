import React from 'react'
import { XStack, View } from 'tamagui'
import { Activity, User, ShieldCheck } from 'lucide-react'

export const MobileNav = ({ active, onNavigate }: any) => (
  <XStack 
    $gtSm={{ display: 'none' }} 
    backgroundColor="rgba(10, 10, 10, 0.98)" 
    borderTopWidth={1} 
    borderColor="rgba(255, 255, 255, 0.05)" 
    justifyContent="space-around" 
    paddingBottom="$4"
    paddingTop="$2"
  >
    {[
      { id: 'HUB', icon: Activity },
      { id: 'TRUST', icon: ShieldCheck },
      { id: 'PROFILE', icon: User }
    ].map(item => (
      <View 
        key={item.id} 
        onPress={() => onNavigate(item.id)}
        padding="$3"
      >
        <item.icon size={24} color={active === item.id ? "#00F0FF" : "white"} opacity={active === item.id ? 1 : 0.3} />
      </View>
    ))}
  </XStack>
)
