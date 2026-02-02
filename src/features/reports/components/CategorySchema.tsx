import React from 'react'
import { YStack, XStack, Text, View } from 'tamagui'
import { Tag, Hash, Shirt, Box, AlertCircle, Info, Cpu, Key, CreditCard } from 'lucide-react'
import { CyberInput } from '../../../components/atoms/CyberInput'
import { ForensicSelect } from '../../../infra/shims/react-native'
import { IncidentSubcategory } from '../../../types/incident'
import { AnimatePresence, MotiView } from 'moti'

/**
 * CATEGORY_SCHEMA (V19.0_KINETIC_GLITCH)
 * Upgrade: 
 * 1. Added "Schema Glitch" animation on category change.
 * 2. Visualizes the "Unloading/Loading" of data modules.
 */

const GUIDANCE_MAP: Record<string, { hint: string, color: string, icon: any }> = {
  [IncidentSubcategory.ELECTRONICS]: { 
    hint: "RECOVERY_PROBABILITY_HIGH: Serial numbers increase match rate by 90%.", 
    color: "#00F0FF",
    icon: Cpu
  },
  [IncidentSubcategory.KEYS]: { 
    hint: "SECURITY_PROTOCOL: Count the keys. Do not describe the cut/teeth publicly.", 
    color: "#FFB400",
    icon: Key
  },
  [IncidentSubcategory.WALLET]: { 
    hint: "IDENTITY_RISK: List cards but NEVER full numbers.", 
    color: "#FF3C3C",
    icon: CreditCard
  },
  'DEFAULT': { 
    hint: "VISUAL_IDENTIFICATION: Distinctive features (stickers, scratches) are best.", 
    color: "#00FF96",
    icon: Tag
  }
};

export const CategorySchema = ({ type, state, actions }: any) => {
  
  const renderGuidance = (sub: string) => {
    const guide = GUIDANCE_MAP[sub] || GUIDANCE_MAP['DEFAULT'];
    const Icon = guide.icon;
    
    return (
      <MotiView 
        from={{ opacity: 0, translateX: -10 }} 
        animate={{ opacity: 1, translateX: 0 }}
        transition={{ type: 'timing', duration: 400 }}
      >
        <XStack backgroundColor={`${guide.color}15`} padding="$3" borderRadius={8} borderWidth={1} borderColor={`${guide.color}40`} space="$2" alignItems="center">
          <Icon size={16} color={guide.color} />
          <Text fontSize="$2" color={guide.color} opacity={0.9} flex={1}>{guide.hint}</Text>
        </XStack>
      </MotiView>
    );
  };

  const renderSpecifics = () => {
    switch (state.category) {
      case IncidentSubcategory.ELECTRONICS:
        return (
          <YStack space="$4">
            {renderGuidance(IncidentSubcategory.ELECTRONICS)}
            <XStack space="$4">
              <YStack flex={1}>
                <Text fontSize="$2" opacity={0.6} marginBottom="$2">BRAND</Text>
                <CyberInput 
                  placeholder="e.g. Dell, Apple" 
                  value={state.brand} 
                  onChangeText={actions.setBrand} 
                />
              </YStack>
              <YStack flex={1}>
                <Text fontSize="$2" opacity={0.6} marginBottom="$2">MODEL</Text>
                <CyberInput 
                  placeholder="e.g. XPS 15, iPhone 14" 
                  value={state.model} 
                  onChangeText={actions.setModel} 
                />
              </YStack>
            </XStack>
          </YStack>
        );

      case IncidentSubcategory.KEYS:
        return (
          <YStack space="$4">
            {renderGuidance(IncidentSubcategory.KEYS)}
            <YStack>
              <Text fontSize="$2" opacity={0.6} marginBottom="$2">KEY_COUNT</Text>
              <CyberInput 
                placeholder="e.g. 3" 
                keyboardType="numeric" 
                value={state.keyCount} 
                onChangeText={actions.setKeyCount} 
              />
            </YStack>
          </YStack>
        );

      case IncidentSubcategory.WALLET:
        return (
          <YStack space="$4">
            {renderGuidance(IncidentSubcategory.WALLET)}
            <YStack>
              <Text fontSize="$2" opacity={0.6} marginBottom="$2">CONTENTS_SUMMARY</Text>
              <CyberInput 
                placeholder="e.g. Student ID, Cash, Debit Card" 
                value={state.walletContents} 
                onChangeText={actions.setWalletContents} 
              />
            </YStack>
          </YStack>
        );

      default:
        return (
          <YStack space="$4">
            {renderGuidance('DEFAULT')}
            <XStack space="$4">
              <YStack flex={1}>
                <Text fontSize="$2" opacity={0.6} marginBottom="$2">PRIMARY_COLOR</Text>
                <CyberInput 
                  placeholder="e.g. Black, Navy Blue" 
                  value={state.color} 
                  onChangeText={(t: string) => actions.updateDynamic ? actions.updateDynamic('color', t) : null} 
                />
              </YStack>
              <YStack flex={1}>
                <Text fontSize="$2" opacity={0.6} marginBottom="$2">MATERIAL</Text>
                <CyberInput 
                  placeholder="e.g. Leather, Nylon" 
                  value={state.material} 
                  onChangeText={(t: string) => actions.updateDynamic ? actions.updateDynamic('material', t) : null} 
                />
              </YStack>
            </XStack>
          </YStack>
        );
    }
  };

  return (
    <YStack space="$6">
      <YStack space="$2">
        <XStack space="$2" alignItems="center" opacity={0.6}>
          <Tag size={16} />
          <Text letterSpacing={1} fontWeight="bold">CLASSIFICATION_LAYER</Text>
        </XStack>
        
        {/* CATEGORY SELECTOR */}
        <ForensicSelect 
          label="ITEM_CATEGORY" 
          value={state.category} 
          onValueChange={actions.setCategory}
          options={[
            { label: 'ELECTRONICS', value: IncidentSubcategory.ELECTRONICS },
            { label: 'KEYS', value: IncidentSubcategory.KEYS },
            { label: 'WALLET / ID', value: IncidentSubcategory.WALLET },
            { label: 'CLOTHING / ACCESSORIES', value: 'CLOTHING' },
            { label: 'BAGS / LUGGAGE', value: 'BAGS' },
            { label: 'OTHER', value: 'OTHER' }
          ]} 
        />
      </YStack>

      {/* DYNAMIC SUB-SCHEMA WITH KINETIC GLITCH */}
      <AnimatePresence exitBeforeEnter>
        {state.category && (
          <MotiView
            key={state.category} // This key trigger causes the unmount/mount animation
            from={{ opacity: 0, scale: 0.95, translateY: 10 }}
            animate={{ opacity: 1, scale: 1, translateY: 0 }}
            exit={{ opacity: 0, scale: 1.05, translateY: -10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          >
            <YStack space="$4" padding="$4" backgroundColor="rgba(255,255,255,0.02)" borderRadius={12} borderWidth={1} borderColor="rgba(255,255,255,0.05)" marginTop="$4">
               {/* "SYSTEM LOADING" LABEL */}
               <XStack justifyContent="flex-end">
                  <Text fontSize="$1" opacity={0.3} fontFamily="monospace">SCHEMA_LOADED: {state.category}</Text>
               </XStack>
               
               {renderSpecifics()}
            </YStack>
          </MotiView>
        )}
      </AnimatePresence>

      {/* CUSTODY LAYER (Only for FOUND) */}
      {type === 'FOUND' && (
        <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 300 }}>
          <YStack space="$4" marginTop="$2">
            <XStack space="$2" alignItems="center" opacity={0.6}>
              <Box size={16} />
              <Text letterSpacing={1} fontWeight="bold">CUSTODY_LAYER</Text>
            </XStack>
            <ForensicSelect 
              label="CUSTODY_STATE" 
              value={state.custody} 
              onValueChange={actions.setCustody}
              options={[
                { label: 'PERSONAL_CUSTODY (I have it)', value: 'PERSONAL_CUSTODY' },
                { label: 'HANDED_TO_SECURITY', value: 'AUTHORITY_CUSTODY' },
                { label: 'LEFT_AT_LOCATION', value: 'LEFT_IN_SITU' }
              ]} 
            />
            {state.custody === 'PERSONAL_CUSTODY' && (
               <YStack>
                 <Text fontSize="$2" opacity={0.6} marginBottom="$2">AVAILABILITY_WINDOW</Text>
                 <CyberInput 
                   placeholder="e.g. M-F 9am-5pm at Library" 
                   value={state.availability} 
                   onChangeText={actions.setAvailability} 
                 />
               </YStack>
            )}
          </YStack>
        </MotiView>
      )}

      {/* COMMON DESCRIPTION */}
      <YStack space="$2" marginTop="$2">
        <Text fontSize="$2" opacity={0.6}>GENERAL_DESCRIPTION</Text>
        <CyberInput 
          multiline 
          numberOfLines={3} 
          placeholder="Describe distinctive features, stickers, or condition..." 
          value={state.description} 
          onChangeText={actions.setDescription} 
        />
      </YStack>

    </YStack>
  )
}
