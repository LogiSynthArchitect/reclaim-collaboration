import React from 'react'
import { Button, styled, Text } from 'tamagui'

/**
 * CYBER_BUTTON V1.3 (STABILITY_PATCH)
 * Fix: Renamed 'size' variant to 'btnSize' to avoid Tamagui font-token conflicts.
 * Logic: Maintained 'fit' variant for intrinsic scaling.
 */
const BaseButton = styled(Button, {
  backgroundColor: '$primary',
  borderRadius: 12,
  height: 48,
  paddingHorizontal: '$4',
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 0,
  width: '100%',
  maxWidth: 240,
  pressStyle: {
    scale: 0.98,
    opacity: 0.9,
  },
  variants: {
    variant: {
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '$primary',
      },
      destructive: {
        backgroundColor: '$destructive',
      }
    },
    // Fix: Using 'btnSize' prevents conflict with Tamagui's 'size' property
    btnSize: {
      small: {
        height: 34,
        paddingHorizontal: '$3',
      }
    },
    fit: {
      true: {
        width: 'auto',
        maxWidth: 'none',
        height: 'auto',
        minHeight: 34
      }
    }
  } as const
})

const ButtonText = styled(Text, {
  color: '$background',
  fontWeight: 'bold',
  fontSize: '$3',
  textTransform: 'uppercase',
  letterSpacing: 1,
  textAlign: 'center',
  variants: {
    variant: {
      outline: { color: '$primary' },
      destructive: { color: '$color' }
    }
  }
})

export const CyberButton = ({ children, variant, btnSize, fit, ...props }: any) => {
  const isString = typeof children === 'string';

  return (
    <BaseButton variant={variant} btnSize={btnSize} fit={fit} {...props}>
      {isString ? (
        <ButtonText variant={variant}>{children}</ButtonText>
      ) : (
        children
      )}
    </BaseButton>
  );
};
