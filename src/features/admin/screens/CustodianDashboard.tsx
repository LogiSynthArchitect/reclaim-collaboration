import React, { useState, useEffect } from 'react';
import { YStack, XStack, View, Text } from 'tamagui';
import { ShieldCheck, Radar, Terminal, ShieldAlert, HardHat } from 'lucide-react';
import { SovereignStickyBar } from '../../dashboard/components/SovereignStickyBar';
import { OverwatchSector } from '../sectors/OverwatchSector';
import { IdentityRegistrySector } from '../sectors/IdentityRegistrySector';
import { SignalConsoleSector } from '../sectors/SignalConsoleSector';
import { ForensicLedgerSector } from '../sectors/ForensicLedgerSector';
import { SovereignStorage } from '../../../infra/storage/sovereign_storage';
import { UserRole } from '../../../types/user';

/**
 * CUSTODIAN_DASHBOARD V1.1 (ROLE_AWARE)
 * - Identity: Dynamic Role Injection (Admin vs Contractor)
 * - Navigation: Context-sensitive visual cues.
 */
export const CustodianDashboard = () => {
  const [activeSector, setActiveSector] = useState('OVERWATCH');
  const [role, setRole] = useState<string>('UNKNOWN');

  useEffect(() => {
    // [SURGICAL_UPDATE] Hydrate Identity from Storage
    const cachedRole = SovereignStorage.getCachedRole();
    setRole(cachedRole || 'UNKNOWN');
  }, []);

  const isContractor = role === UserRole.CONTRACTOR;

  const NavItem = ({ icon: Icon, label, id }: any) => {
    const isActive = activeSector === id;
    const activeColor = isContractor ? '#FFB400' : '#00F0FF'; // Yellow for Contractor, Cyan for Admin

    return (
      <View 
        onPress={() => setActiveSector(id)}
        padding="$5" 
        backgroundColor={isActive ? (isContractor ? "rgba(255, 180, 0, 0.1)" : "rgba(0, 240, 255, 0.1)") : "transparent"}
        borderLeftWidth={4}
        borderColor={isActive ? activeColor : "transparent"}
        cursor="pointer"
        hoverStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
        pressStyle={{ scale: 0.95, opacity: 0.8 }}
      >
        <YStack space="$2" alignItems="center">
          <Icon 
            size={22} 
            color={isActive ? activeColor : "white"} 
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
    <YStack flex={1} backgroundColor="#050505">
      {/* SYSTEM BAR - DYNAMIC IDENTITY */}
      <SovereignStickyBar 
        user={{ 
          name: isContractor ? 'SITE_CONTRACTOR' : 'CUSTODIAN_ROOT', 
          role: role 
        }} 
      />

      <XStack flex={1}>
        {/* ADMIN SIDEBAR */}
        <View 
          width={100} 
          backgroundColor="#0a0a0a" 
          borderRightWidth={1} 
          borderColor="rgba(255, 255, 255, 0.05)"
        >
           {/* [LOGIC] Contractors might prioritize Signals/Overwatch */}
           <NavItem icon={ShieldAlert} label="OVERWATCH" id="OVERWATCH" />
           <NavItem icon={Radar} label="SIGNALS" id="SIGNALS" />
           
           {/* [VISUAL] Registry/Ledger available to all Guardians */}
           <NavItem icon={ShieldCheck} label="REGISTRY" id="REGISTRY" />
           <NavItem icon={Terminal} label="LEDGER" id="LEDGER" />
           
           {/* [INDICATOR] Extra visual cue for Contractor mode */}
           {isContractor && (
             <YStack marginTop="$4" alignItems="center" opacity={0.5}>
               <HardHat size={16} color="#FFB400" />
             </YStack>
           )}
        </View>

        {/* MAIN WORKSPACE AREA */}
        <YStack flex={1} paddingHorizontal="$4" paddingVertical="$4">
           {activeSector === 'OVERWATCH' && <OverwatchSector />}
           {activeSector === 'REGISTRY' && <IdentityRegistrySector />}
           {activeSector === 'SIGNALS' && <SignalConsoleSector />}
           {activeSector === 'LEDGER' && <ForensicLedgerSector />}
        </YStack>
      </XStack>
    </YStack>
  );
};
