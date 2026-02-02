import { createTamagui, createFont } from '@tamagui/core'
import { config as configBase } from '@tamagui/config/v3'

// SOVEREIGN FONT STACK (CROSS-PLATFORM)
const sovereignFont = createFont({
  family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  size: {
    1: 12, 2: 13, 3: 15, 4: 17, 5: 20, 6: 24, 7: 30, 8: 48, 9: 64, true: 15,
  },
  lineHeight: {
    1: 16, 2: 20, 3: 24, 4: 28, 5: 32, 6: 40,
  },
  weight: {
    1: '300', 3: '400', 4: '500', 6: '600', 7: '700',
  },
  letterSpacing: {
    1: 0, 2: -0.3, 3: -0.5,
  },
})

export const config = createTamagui({
  ...configBase,
  fonts: {
    heading: sovereignFont,
    body: sovereignFont,
  },
  themes: {
    dark: {
      background: '#050505',
      backgroundStrong: '#0A0A0A',
      backgroundSoft: '#141414',
      color: '#FFFFFF',
      borderColor: '#1F1F1F',
      borderColorHover: '#2A2A2A', // [FIX] Added missing hover token
      borderColorFocus: '#333333', // [FIX] Added missing focus token
      primary: '#00F0FF',
    },
    light: {
      background: '#FFFFFF',
      backgroundStrong: '#F5F5F5',
      color: '#000000',
      borderColor: '#E0E0E0',
      borderColorHover: '#D0D0D0', // [FIX] Added missing hover token
      borderColorFocus: '#C0C0C0', // [FIX] Added missing focus token
      primary: '#00F0FF',
    }
  },
  settings: {
    ...configBase.settings,
    fastSchemeChange: true,
  },
})

export type AppConfig = typeof config
declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends AppConfig {}
}
export default config
