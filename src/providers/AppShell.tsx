import { TamaguiProvider, Theme, createMedia } from 'tamagui'
import config from '../tamagui.config'
import { ReactNode } from 'react'

// 1. DEFINE THE ADAPTIVE BREAKPOINTS
const media = createMedia({
  xs: { maxWidth: 660 },
  sm: { maxWidth: 800 },
  md: { maxWidth: 1020 },
  lg: { maxWidth: 1280 },
  xl: { maxWidth: 1420 },
  gtSm: { minWidth: 800 + 1 }, // Switch to Tablet/Desktop logic above 800px
})

/**
 * THE SOVEREIGN SHELL
 * Provides the media query context for adaptive rearrangement.
 */
export const AppShell = ({ children }: { children: ReactNode }) => {
  return (
    <TamaguiProvider config={config} defaultTheme="dark">
      <Theme name="dark">
        {children}
      </Theme>
    </TamaguiProvider>
  )
}
