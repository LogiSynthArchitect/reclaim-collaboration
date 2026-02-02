import React from 'react'
import { YStack, Text, XStack, Spinner, ScrollView, View } from 'tamagui'
import { CyberInput } from '../../../components/atoms/CyberInput'
import { CyberButton } from '../../../components/atoms/CyberButton'
import { useGateway } from '../hooks/useGateway'
import { Backpack, Shield, IdCard, Lock, Info, HardHat } from 'lucide-react'
import { UserRole } from '../../../types/user'

/**
 * KINETIC_GATEWAY V4.3.0 (HUMAN_LANGUAGE_PATCH)
 * - Spacing: Injected $6 margin between subtitle and inputs.
 * - Language: Replaced dev terms (Mesh/Authenticate) with human terms (Campus/Login).
 * - Aesthetics: Preserved Kinetic Obsidian style.
 */
export const Gateway = () => {
  const { form, view, submit } = useGateway()
  
  const themeColor = view.role === UserRole.STUDENT 
    ? "#00F0FF" 
    : (view.role === UserRole.CONTRACTOR ? "#FFB400" : "#BF5AF2")

  return (
    <XStack flex={1} backgroundColor="#050505">
      {/* LEFT: CINEMATIC VISUAL (Desktop Only) */}
      <YStack 
        flex={1} backgroundColor="#080808" justifyContent="center" alignItems="center" 
        display="none" $gtSm={{ display: 'flex' }} borderRightWidth={1} borderRightColor="rgba(255,255,255,0.05)"
      >
        <YStack space="$4" alignItems="center" scale={0.7}>
           <View padding="$8" borderRadius={100} backgroundColor={themeColor + "11"} borderWidth={2} borderColor={themeColor + "33"}>
             {view.role === UserRole.STUDENT && <Backpack size={80} color={themeColor} />}
             {view.role === UserRole.CONTRACTOR && <HardHat size={80} color={themeColor} />}
             {view.role === UserRole.ADMIN && <Shield size={80} color={themeColor} />}
           </View>
           <Text color="white" fontSize="$8" fontWeight="900" letterSpacing={4}>RECLAIM</Text>
           <Text color={themeColor} fontSize="$2" fontWeight="bold" letterSpacing={2}>CAMPUS GATEWAY</Text>
        </YStack>
      </YStack>

      {/* RIGHT: THE PORTAL */}
      <ScrollView flex={1} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <YStack padding="$6" maxWidth={420} marginHorizontal="auto" width="100%" space="$5">
          
          {/* 1. IDENTITY SELECTOR */}
          <YStack space="$3">
            <Text color="white" opacity={0.3} fontSize="$1" fontWeight="bold" textAlign="center" letterSpacing={1}>CHOOSE YOUR ROLE</Text>
            <XStack space="$3" justifyContent="center">
              <IdentityOption 
                active={view.role === UserRole.STUDENT} 
                label="STUDENT" icon={Backpack} color="#00F0FF"
                onPress={() => view.setRole(UserRole.STUDENT)}
              />
              <IdentityOption 
                active={view.role === UserRole.CONTRACTOR} 
                label="CONTRACTOR" icon={HardHat} color="#FFB400"
                onPress={() => view.setRole(UserRole.CONTRACTOR)}
              />
              <IdentityOption 
                active={view.role === UserRole.ADMIN} 
                label="ADMIN" icon={Shield} color="#BF5AF2"
                onPress={() => view.setRole(UserRole.ADMIN)}
              />
            </XStack>
          </YStack>

          {/* 2. FORM AREA */}
          <YStack marginTop="$6">
            <YStack space="$1" marginBottom="$6"> {/* Vertical space between title and inputs */}
              <Text color="white" fontSize="$6" fontWeight="900">
                {view.isRegistering ? 'JOIN THE CAMPUS' : 'WELCOME BACK'}
              </Text>
              <Text color="white" opacity={0.5} fontSize="$2" fontWeight="bold">
                Confirm your identity to enter the system.
              </Text>
            </YStack>

            {view.error && (
              <View padding="$3" marginBottom="$4" backgroundColor="rgba(255,59,48,0.1)" borderRadius={8} borderWidth={1} borderColor="#FF3B30">
                <Text color="#FF3B30" fontSize="$1" fontWeight="bold">{view.error}</Text>
              </View>
            )}

            <YStack space="$2">
              <LabeledInput 
                icon={IdCard} label="EMAIL ADDRESS" color={themeColor}
                placeholder="yourname@gctu.edu.gh" value={form.email} onChangeText={form.setEmail}
              />

              {view.isRegistering && view.role === UserRole.STUDENT && (
                <LabeledInput 
                  icon={Info} label="STUDENT ID" color={themeColor}
                  placeholder="10-Digit ID Number" value={form.indexNumber} onChangeText={form.setIndexNumber}
                />
              )}

              <LabeledInput 
                icon={Lock} label="PASSWORD" color={themeColor}
                placeholder="••••••••" secureTextEntry value={form.pass} onChangeText={form.setPass}
              />
            </YStack>

            <YStack space="$4" marginTop="$4">
              <CyberButton 
                onPress={submit} 
                backgroundColor={themeColor} 
                disabled={view.isLoading || !view.isFormComplete}
                opacity={view.isFormComplete ? 1 : 0.4}
              >
                {view.isLoading ? <Spinner color="black" /> : (view.isRegistering ? 'CREATE ACCOUNT' : 'LOG IN')}
              </CyberButton>

              <XStack justifyContent="center" space="$2">
                <Text color="white" opacity={0.4} fontSize="$2">
                  {view.isRegistering ? 'Already registered?' : 'Need an account?'}
                </Text>
                <Text color={themeColor} fontWeight="bold" fontSize="$2" onPress={() => view.setIsRegistering(!view.isRegistering)}>
                  {view.isRegistering ? 'Sign In' : 'Join Now'}
                </Text>
              </XStack>
            </YStack>
          </YStack>

        </YStack>
      </ScrollView>
    </XStack>
  )
}

const IdentityOption = ({ active, label, icon: Icon, color, onPress }: any) => (
  <YStack alignItems="center" space="$2" onPress={onPress} cursor="pointer" flex={1}>
    <View 
      padding="$3" borderRadius={10} borderWidth={1} 
      borderColor={active ? color : "rgba(255,255,255,0.1)"}
      backgroundColor={active ? color + "11" : "transparent"}
      alignItems="center" justifyContent="center"
    >
      <Icon size={20} color={active ? color : "white"} opacity={active ? 1 : 0.3} />
    </View>
    <Text fontSize={9} fontWeight="bold" color={active ? color : "white"} opacity={active ? 1 : 0.3} textAlign="center">{label}</Text>
  </YStack>
)

const LabeledInput = ({ icon: Icon, label, color, ...props }: any) => (
  <YStack space="$1" marginBottom="$2">
    <XStack space="$2" alignItems="center" opacity={0.5}>
      <Icon size={10} color={color} />
      <Text color="white" fontSize={10} fontWeight="bold" letterSpacing={1}>{label}</Text>
    </XStack>
    <CyberInput {...props} />
  </YStack>
)
