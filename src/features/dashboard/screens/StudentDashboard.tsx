import React from 'react'
import { YStack, XStack, View, ScrollView } from 'tamagui'
import { useStudentDashboard } from '../hooks/useStudentDashboard'
import { SovereignStickyBar } from '../components/SovereignStickyBar'
import { SovereignSidebar } from '../components/SovereignSidebar'
import { MobileNav } from '../components/MobileNav'
import { HubSector } from '../sectors/HubSector'
import { ProfileSector } from '../sectors/ProfileSector'
import { TrustSector } from '../sectors/TrustSector'

/**
 * STUDENT_DASHBOARD V2.4 (PROP_ALIGNMENT_FIX)
 * - Fix: Aligned HubSector props to match V2.3 definition (state vs data).
 * - Fix: Mapped telemetry to health.
 */
export const StudentDashboard = () => {
  const { state, actions } = useStudentDashboard();
  
  const renderActiveSector = () => {
    switch (state.activeSector) {
      case 'HUB': 
        // [FIX] Pass 'state' prop with correct mapping
        return <HubSector 
          state={{
            user: state.user,
            health: state.telemetry,
            matches: state.matches,
            feed: state.feed
          }} 
          onNavigate={actions.setSector} 
        />;
      case 'PROFILE': 
        return <ProfileSector user={state.user} actions={actions} />;
      case 'TRUST': 
        return <TrustSector />;
      default: 
        return <HubSector 
          state={{
            user: state.user,
            health: state.telemetry,
            matches: state.matches,
            feed: state.feed
          }} 
          onNavigate={actions.setSector} 
        />;
    }
  };

  return (
    <YStack flex={1} backgroundColor="#050505">
      <SovereignStickyBar user={state.user} />
      
      <XStack flex={1}>
        {/* SLEEK SIDEBAR: Narrower 90px profile */}
        <View 
          $sm={{ display: 'none' }} 
          width={90}
          borderRightWidth={1}
          borderColor="rgba(255, 255, 255, 0.06)"
          backgroundColor="#0a0a0a"
        >
          <SovereignSidebar 
            active={state.activeSector} 
            onNavigate={actions.setSector} 
          />
        </View>

        {/* MAIN CONTENT AREA: With Safe-Zone Gutters */}
        <YStack 
          flex={1} 
          position="relative"
          paddingHorizontal="$4" 
          paddingVertical="$4"
          $sm={{ paddingHorizontal: "$3", paddingVertical: "$3" }}
        >
          <ScrollView width="100%" flex={1} showsVerticalScrollIndicator={false}>
             {renderActiveSector()}
          </ScrollView>
        </YStack>
      </XStack>

      {/* MOBILE NAV */}
      <View 
        position="absolute" 
        bottom={0} 
        width="100%" 
        $gtSm={{ display: 'none' }}
        zIndex={1000}
      >
        <MobileNav active={state.activeSector} onNavigate={actions.setSector} />
      </View>
    </YStack>
  );
}
