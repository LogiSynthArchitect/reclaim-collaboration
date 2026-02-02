import React from 'react';
import { YStack, XStack, Text, View } from 'tamagui';
import { useGateway } from '../hooks/useGateway';
import { CyberInput } from '../../../components/atoms/CyberInput';
import { CyberButton } from '../../../components/atoms/CyberButton';
import { UserRole } from '../../../types/user';
import { MotiView } from 'moti';
import { Cpu } from 'lucide-react';

/**
 * KINETIC_PRISM_GATEWAY V2.1 (NEURAL_MESH_EDITION)
 * Status: SOVEREIGN_COMPLIANT
 * Requirement: Preserves Cyber atoms, injects background animation.
 */
export const Gateway = () => {
  const { state, actions } = useGateway();

  const isCustodian = state.role === UserRole.ADMIN;
  const accentColor = isCustodian ? '#BF5AF2' : '#00F0FF';

  return (
    <YStack flex={1} backgroundColor="#050505" alignItems="center" justifyContent="center" padding="$4">
      {/* 0. NEURAL MESH BACKGROUND */}
      <View position="absolute" top={0} left={0} right={0} bottom={0} zIndex={-1} overflow="hidden">
        {[...Array(6)].map((_, i) => (
          <MotiView
            key={i}
            from={{ opacity: 0.1, scale: 1, x: Math.random() * 200 - 100, y: Math.random() * 200 - 100 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.5, 1],
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
            }}
            transition={{
              duration: 10000 + i * 2000,
              loop: true,
              type: 'timing',
            }}
            style={{
              position: 'absolute',
              width: 300,
              height: 300,
              borderRadius: 150,
              borderWidth: 1,
              borderColor: accentColor,
              left: (i % 3) * 40 + '%',
              top: Math.floor(i / 3) * 50 + '%',
            }}
          />
        ))}
      </View>

      {/* 1. KINETIC HEADER */}
      <YStack space="$2" alignItems="center" marginBottom="$8">
         <MotiView
           animate={{ rotate: isCustodian ? '180deg' : '0deg' }}
           transition={{ type: 'spring', damping: 15 }}
         >
           <Cpu size={40} color={accentColor} />
         </MotiView>
         <Text color="white" fontSize="$6" fontWeight="900" letterSpacing={4}>
            RECLAIM_CORE <Text color={accentColor}>V4</Text>
         </Text>
         <Text color="white" opacity={0.4} fontSize="$2" letterSpacing={1}>
            {isCustodian ? 'CUSTODIAN_ENTRY_POINT' : 'STUDENT_NETWORK_NODE'}
         </Text>
      </YStack>

      {/* 2. ROLE SELECTOR */}
      <XStack 
        backgroundColor="rgba(255,255,255,0.03)" 
        borderRadius="$4" 
        padding="$1.5" 
        marginBottom="$6"
        borderWidth={1}
        borderColor="rgba(255,255,255,0.05)"
      >
        <RoleTab 
          label="STUDENT" 
          active={!isCustodian} 
          onPress={() => actions.setRole(UserRole.STUDENT)} 
          color="#00F0FF"
        />
        <RoleTab 
          label="CUSTODIAN" 
          active={isCustodian} 
          onPress={() => actions.setRole(UserRole.ADMIN)} 
          color="#BF5AF2"
        />
      </XStack>

      {/* 3. THE PRISM CARD */}
      <MotiView
        animate={{
          borderColor: accentColor + '44',
          shadowColor: accentColor,
          scale: state.status === 'SCANNING' ? 0.98 : 1,
        }}
        transition={{ type: 'timing', duration: 500 }}
        style={{
          width: '100%',
          maxWidth: 420,
          backgroundColor: 'rgba(10,10,10,0.85)',
          borderRadius: 20,
          borderWidth: 1,
          padding: 24,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.5,
          shadowRadius: 20,
        }}
      >
        <YStack space="$5">
           {!isCustodian && (
             <XStack justifyContent="center" space="$4" marginBottom="$2">
                <Text 
                  color="white" 
                  opacity={state.mode === 'LOGIN' ? 1 : 0.3} 
                  fontWeight="bold"
                  cursor="pointer"
                  onPress={() => actions.setMode('LOGIN')}
                >LOGIN</Text>
                <Text color="white" opacity={0.1}>|</Text>
                <Text 
                  color="white" 
                  opacity={state.mode === 'REGISTER' ? 1 : 0.3} 
                  fontWeight="bold"
                  cursor="pointer"
                  onPress={() => actions.setMode('REGISTER')}
                >REGISTER</Text>
             </XStack>
           )}

           {state.error && (
              <MotiView from={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <View backgroundColor="rgba(255,59,48,0.1)" padding="$3" borderRadius={8} borderWidth={1} borderColor="#FF3B30">
                   <Text color="#FF3B30" fontSize="$2" fontWeight="bold">{state.error}</Text>
                </View>
              </MotiView>
           )}

           <YStack space="$4">
              {state.mode === 'REGISTER' && (
                <CyberInput 
                  placeholder="FULL_NAME" 
                  value={state.formData.name}
                  onChangeText={(t) => actions.updateForm({ name: t })}
                />
              )}
              <CyberInput 
                placeholder={isCustodian ? "ROOT_ACCESS_ID" : "INDEX_NUMBER"} 
                value={state.formData.index}
                onChangeText={(t) => actions.updateForm({ index: t })}
              />
              <CyberInput 
                placeholder="SECURITY_KEY" 
                secureTextEntry
                value={state.formData.password}
                onChangeText={(t) => actions.updateForm({ password: t })}
              />
           </YStack>

           <CyberButton 
             variant="primary" 
             onPress={actions.initiateSession}
             disabled={state.status === 'SCANNING'}
           >
              {state.status === 'SCANNING' ? 'VERIFYING...' : 'INITIATE_SESSION'}
           </CyberButton>
        </YStack>
      </MotiView>

      <Text marginTop="$8" color="white" opacity={0.2} fontSize="$1" letterSpacing={1}>
        PROTOCOL_VERSION: {isCustodian ? 'ADMIN_V1.2' : 'USER_V4.0'}
      </Text>
    </YStack>
  );
};

const RoleTab = ({ label, active, onPress, color }: any) => (
  <View 
    onPress={onPress}
    paddingVertical="$2"
    paddingHorizontal="$6"
    borderRadius="$3"
    backgroundColor={active ? color : 'transparent'}
    cursor="pointer"
  >
    <Text color={active ? 'black' : 'white'} fontWeight="900" fontSize="$1" letterSpacing={1}>
      {label}
    </Text>
  </View>
);
