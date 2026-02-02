import { styled, Button, Text } from 'tamagui'

/**
 * REPORT_ACTION (V19.3_CONTRAST_FIX)
 * Fixes:
 * 1. Enabled State: Cyan BG + BLACK Text (High Contrast).
 * 2. Disabled State: Dark BG + WHITE Text (Readable).
 */

export const ReportAction = styled(Button, {
  // [ENABLED STATE]
  backgroundColor: '#00F0FF',
  color: '#000000', // Force BLACK text on Cyan
  
  borderRadius: 8,
  height: 54,
  borderWidth: 0,
  
  // Text Styling Props (passed to internal Text)
  fontWeight: 'bold',
  letterSpacing: 2,
  fontSize: '$3',

  pressStyle: { 
    scale: 0.98, 
    opacity: 0.8 
  },
  
  hoverStyle: { 
    backgroundColor: '#00D6E6' 
  },
  
  // [DISABLED STATE]
  disabledStyle: { 
    backgroundColor: 'rgba(255,255,255,0.05)', 
    opacity: 0.5,
    color: 'white' // Force WHITE text on Dark BG
  }
})

export const ReportBackAction = styled(Button, {
  backgroundColor: 'transparent',
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.1)',
  borderRadius: 8,
  height: 54,
  
  // Text Styling
  color: 'white',
  opacity: 0.6,
  fontWeight: 'bold', 
  letterSpacing: 1,

  pressStyle: { 
    backgroundColor: 'rgba(255,255,255,0.05)',
    opacity: 1
  }
})
