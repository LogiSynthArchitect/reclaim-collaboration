import React, { forwardRef } from 'react'
import { Input, Label, YStack, XStack, styled } from 'tamagui'

const StyledInput = styled(Input, {
  flex: 1,
  borderWidth: 1,
  borderColor: '$borderColor',
  backgroundColor: '$backgroundStrong',
  color: '$color',
  borderRadius: 12, // UPDATED: Rounded Corners
  paddingRight: '$10',
  focusStyle: {
    borderColor: '$primary',
    borderWidth: 2,
  },
  placeholderTextColor: '$borderColor',
})

const StyledLabel = styled(Label, {
  color: '$color',
  fontSize: '$3',
  textTransform: 'uppercase',
  opacity: 0.8,
  marginBottom: '$1',
})

export const CyberInput = forwardRef(({ label, rightIcon, ...props }: any, ref) => (
  <YStack width="100%" marginBottom="$4">
    {label && <StyledLabel>{label}</StyledLabel>}
    <XStack alignItems="center" position="relative">
      <StyledInput {...props} ref={ref} />
      {rightIcon && (
        <XStack position="absolute" right="$3" zIndex={10} pointerEvents="auto" justifyContent="center" alignItems="center">
          {rightIcon}
        </XStack>
      )}
    </XStack>
  </YStack>
))
