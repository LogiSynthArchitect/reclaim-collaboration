import React from 'react'
import { YStack, Text, Select, Adapt, Sheet } from 'tamagui'
import { ChevronDown, Check } from 'lucide-react'

// Export core components
export { 
  View, Text, Image, ScrollView, TextInput, TouchableOpacity, 
  StyleSheet, Platform, Dimensions, Animated 
} from 'react-native-web'

/**
 * FORENSIC_SELECT (V16.3_TAMAGUI_SHEET)
 * Upgrade: Replaces HTML <select> with Tamagui Sheet-based Select for Cyber aesthetic.
 */
export const ForensicSelect = ({ label, value, onValueChange, options = [] }: any) => {
  return (
    <YStack space="$2">
      {label && <Text fontSize="$1" fontWeight="bold" opacity={0.6} letterSpacing={1} color="$color">{label}</Text>}
      
      <Select value={value} onValueChange={onValueChange} disablePreventBodyScroll>
        <Select.Trigger 
          iconAfter={<ChevronDown size={16} color="white" opacity={0.5}/>} 
          height={54}
          backgroundColor="rgba(0,0,0,0.3)"
          borderColor="$borderColor" 
          borderWidth={1} 
          borderRadius={8}
        >
          <Select.Value placeholder="SELECT_OPTION" color="white" fontWeight="bold" />
        </Select.Trigger>

        <Adapt when="sm" platform="touch">
          <Sheet modal dismissOnSnapToBottom>
            <Sheet.Frame>
              <Sheet.ScrollView>
                <Adapt.Contents />
              </Sheet.ScrollView>
            </Sheet.Frame>
            <Sheet.Overlay />
          </Sheet>
        </Adapt>

        <Select.Content zIndex={200000}>
          <Select.Viewport minWidth={200} backgroundColor="#151515" borderColor="$borderColor" borderWidth={1} borderRadius={12}>
            <Select.Group space="$0">
              {options.map((item: any, i: number) => (
                <Select.Item index={i} key={item.value} value={item.value}>
                  <Select.ItemText color="white" fontWeight="bold">{item.label}</Select.ItemText>
                  <Select.ItemIndicator marginLeft="auto">
                    <Check size={16} color="#00F0FF" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Viewport>
        </Select.Content>
      </Select>
    </YStack>
  )
}

/**
 * DATE_TIME_PICKER (V16.3_WEB_ADAPTER)
 * Note: For Web compatibility, we still wrap the native input but style it.
 */
export const DateTimePicker = ({ value, onChange, mode = 'datetime' }: any) => {
  return (
    <YStack 
      backgroundColor="rgba(0,0,0,0.3)" 
      borderColor="$borderColor" 
      borderWidth={1} 
      borderRadius={8} 
      padding="$3"
      height={54}
      justifyContent="center"
    >
      <input
        type={mode === 'time' ? 'time' : 'datetime-local'}
        value={mode === 'time' 
          ? value.toTimeString().slice(0, 5) 
          : value.toISOString().slice(0, 16)
        }
        onChange={(e) => {
          if (!e.target.value) return;
          const [h, m] = e.target.value.split(':');
          const date = new Date(value);
          date.setHours(parseInt(h), parseInt(m));
          onChange(null, date);
        }}
        style={{
          backgroundColor: 'transparent',
          color: 'white',
          border: 'none',
          fontFamily: 'monospace',
          fontSize: '14px',
          outline: 'none',
          width: '100%'
        }}
      />
    </YStack>
  )
}
