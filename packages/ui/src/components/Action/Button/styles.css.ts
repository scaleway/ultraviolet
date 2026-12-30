import { theme } from '@ultraviolet/themes'
import { recipe } from '@vanilla-extract/recipes'
import { SIZE_GAP_KEY, SIZE_HEIGHT, SIZE_PADDING_KEY } from './constants'

const { monochrome } = theme.colors.other

const sentiments = [
  'primary',
  'secondary',
  'danger',
  'info',
  'success',
  'warning',
  'neutral',
  'black',
  'white',
] as const

type Sentiment = (typeof sentiments)[number]
type ColorSentiment = Exclude<Sentiment, 'black' | 'white'>
type Variant = 'filled' | 'ghost' | 'outlined'

const FOCUS_RING_KEY = {
  black: 'focusNeutral',
  danger: 'focusDanger',
  info: 'focusInfo',
  neutral: 'focusNeutral',
  primary: 'focusPrimary',
  // @note: no focusSecondary so far, it will be added later, so far focusPrimary sounds fine
  secondary: 'focusPrimary',
  success: 'focusSuccess',
  warning: 'focusWarning',
  white: 'focusNeutral',
} as const

const sentimentThemeMap: Record<ColorSentiment, typeof theme.colors.primary> = {
  danger: theme.colors.danger,
  info: theme.colors.info,
  neutral: theme.colors.neutral,
  primary: theme.colors.primary,
  secondary: theme.colors.secondary,
  success: theme.colors.success,
  warning: theme.colors.warning,
}

type StyleTokens = {
  background: string
  backgroundDisabled?: string
  backgroundHover: string
  border?: string
  borderDisabled?: string
  borderHover?: string
  color: string
  colorDisabled: string
  colorHover: string
  outline: string
}

type SentimentTokens = Record<Variant, StyleTokens>

function getColorTokens(sentiment: ColorSentiment): SentimentTokens {
  const colors = sentimentThemeMap[sentiment]
  const isNeutral = sentiment === 'neutral'

  return {
    filled: {
      background: colors.backgroundStrong,
      backgroundDisabled: colors.backgroundStrongDisabled,
      backgroundHover: colors.backgroundStrongHover,
      color: colors.textStrong,
      colorDisabled: colors.textStrongDisabled,
      colorHover: colors.textStrongHover,
      outline: isNeutral ? theme.colors.neutral.borderStronger : colors.border,
    },
    outlined: {
      background: 'none',
      backgroundHover: isNeutral ? theme.colors.neutral.backgroundWeakHover : colors.backgroundHover,
      border: isNeutral ? colors.borderStrong : colors.border,
      borderDisabled: isNeutral ? colors.borderStrongDisabled : colors.borderDisabled,
      borderHover: isNeutral ? colors.borderStrongHover : colors.borderHover,
      color: colors.text,
      colorDisabled: colors.textDisabled,
      colorHover: colors.textHover,
      outline: isNeutral ? theme.colors.neutral.borderStronger : colors.border,
    },
    ghost: {
      background: 'none',
      backgroundHover: isNeutral ? theme.colors.neutral.backgroundWeakHover : colors.backgroundHover,
      color: colors.text,
      colorDisabled: colors.textDisabled,
      colorHover: colors.textHover,
      outline: isNeutral ? theme.colors.neutral.borderStronger : colors.border,
    },
  }
}

function getMonochromeTokens(sentiment: 'black' | 'white'): SentimentTokens {
  const background = monochrome[sentiment]
  const foreground = monochrome[sentiment === 'black' ? 'white' : 'black']

  return {
    filled: {
      background: background.background,
      backgroundDisabled: background.backgroundDisabled,
      backgroundHover: background.backgroundHover,
      color: foreground.text,
      colorDisabled: background.textDisabled,
      colorHover: foreground.textHover,
      outline: background.border,
    },
    outlined: {
      background: 'none',
      backgroundHover: background.backgroundHover,
      border: background.border,
      borderDisabled: background.borderDisabled,
      borderHover: background.borderHover,
      color: background.text,
      colorDisabled: background.textDisabled,
      colorHover: foreground.textHover,
      outline: background.border,
    },
    ghost: {
      background: 'none',
      backgroundHover: background.backgroundHover,
      color: background.text,
      colorDisabled: background.textDisabled,
      colorHover: foreground.textHover,
      outline: background.border,
    },
  }
}

function getVariantStyle(variant: Variant, sentiment: Sentiment) {
  const tokens =
    sentiment === 'black' || sentiment === 'white'
      ? getMonochromeTokens(sentiment)[variant]
      : getColorTokens(sentiment)[variant]
  const hasBorder = tokens.border !== undefined

  return {
    background: tokens.background,
    border: hasBorder ? `1px solid ${tokens.border}` : 'none',
    color: tokens.color,
    selectors: {
      '&:hover, &:active, &[aria-expanded=true]': {
        background: tokens.backgroundHover,
        color: tokens.colorHover,
        borderColor: tokens.borderHover,
      },
      '&:disabled': {
        background: tokens.backgroundDisabled ?? 'none',
        color: tokens.colorDisabled,
        borderColor: tokens.borderDisabled,
      },
      '&:active:not(:disabled)': {
        boxShadow: theme.shadows[FOCUS_RING_KEY[sentiment]],
      },
      '&:focus-visible': {
        outline: `2px solid ${tokens.outline}`,
        borderRadius: theme.radii.default,
        outlineOffset: theme.space['0.25'],
      },
    },
  }
}

const sharedSizeStyled = {
  fontFamily: theme.typography.bodySmallStrong.fontFamily,
  fontSize: theme.typography.bodySmallStrong.fontSize,
  fontWeight: theme.typography.bodySmallStrong.weight,
  letterSpacing: theme.typography.bodySmallStrong.letterSpacing,
  lineHeight: theme.typography.bodySmallStrong.lineHeight,
}

const button = recipe({
  base: {
    alignItems: 'center',
    borderRadius: theme.radii.default,
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    justifyContent: 'center',
    outlineOffset: '2px',
    position: 'relative',
    selectors: {
      '&:hover': {
        textDecoration: 'none',
      },
    },
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  },
  compoundVariants: (['filled', 'outlined', 'ghost'] as const).flatMap(variant =>
    sentiments.map(sentiment => ({
      style: getVariantStyle(variant, sentiment),
      variants: { sentiment, variant },
    })),
  ),
  defaultVariants: {
    disabled: false,
    fullWidth: false,
    sentiment: 'primary',
    size: 'large',
    variant: 'filled',
  },
  variants: {
    disabled: {
      false: {
        cursor: 'pointer',
      },
      true: {
        cursor: 'not-allowed',
      },
    },
    fullWidth: {
      false: {
        width: 'auto',
      },
      true: {
        width: '100%',
      },
    },
    sentiment: {
      black: {},
      danger: {},
      info: {},
      neutral: {},
      primary: {},
      secondary: {},
      success: {},
      warning: {},
      white: {},
    },
    size: {
      large: {
        fontFamily: theme.typography.bodyStrong.fontFamily,
        fontSize: theme.typography.bodyStrong.fontSize,
        fontWeight: theme.typography.bodyStrong.weight,
        gap: theme.space[SIZE_GAP_KEY.large],
        height: theme.sizing[SIZE_HEIGHT.large],
        letterSpacing: theme.typography.bodyStrong.letterSpacing,
        lineHeight: theme.typography.bodyStrong.lineHeight,
        paddingLeft: theme.space[SIZE_PADDING_KEY.large],
        paddingRight: theme.space[SIZE_PADDING_KEY.large],
      },
      medium: {
        gap: theme.space[SIZE_GAP_KEY.medium],
        height: theme.sizing[SIZE_HEIGHT.medium],
        paddingLeft: theme.space[SIZE_PADDING_KEY.medium],
        paddingRight: theme.space[SIZE_PADDING_KEY.medium],
        ...sharedSizeStyled,
      },
      small: {
        gap: theme.space[SIZE_GAP_KEY.small],
        height: theme.sizing[SIZE_HEIGHT.small],
        paddingLeft: theme.space[SIZE_PADDING_KEY.small],
        paddingRight: theme.space[SIZE_PADDING_KEY.small],
        ...sharedSizeStyled,
      },
      xsmall: {
        gap: theme.space[SIZE_GAP_KEY.xsmall],
        height: theme.sizing[SIZE_HEIGHT.xsmall],
        paddingLeft: theme.space[SIZE_PADDING_KEY.xsmall],
        paddingRight: theme.space[SIZE_PADDING_KEY.xsmall],
        ...sharedSizeStyled,
      },
    },
    variant: {
      filled: {},
      ghost: {},
      outlined: {},
    },
  },
})

export const buttonStyle = { button }
