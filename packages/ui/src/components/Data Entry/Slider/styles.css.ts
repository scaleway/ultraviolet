import { theme } from '@ultraviolet/themes'
import { createVar, style } from '@vanilla-extract/css'
import type { CSSProperties } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { THUMB_SIZE } from './constant'

export const tooltipLeft = createVar()
export const thumbColor = createVar()
export const leftVar = createVar()
export const leftOption = createVar()

const container = style({ marginBottom: theme.space[3] })

const tooltip = style({
  left: `${tooltipLeft} !important`,
  position: 'absolute',
  width: 'fit-content',
})

const datalist = recipe({
  base: {
    display: 'flex',
    height: theme.typography.caption.lineHeight,
    position: 'relative',
    width: '100%',
  },
  variants: {
    double: {
      true: {
        marginTop: theme.space[5],
      },
    },
  },
})

const option = recipe({
  base: {
    display: 'flex',
    left: leftOption,
    position: 'absolute',
    transform: 'translateX(-50%)',
    whiteSpace: 'nowrap',
  },
  variants: {
    left: {
      true: {
        left: 0,
        transform: 'none',
      },
    },
    right: {
      true: {
        left: '100%',
        transform: 'translateX(-100%)',
      },
    },
  },
})

const sliderThumbDefaultStyle = {
  appearance: 'none',
  background: thumbColor,
  border: 'none',
  borderRadius: theme.radii.circle,
  boxShadow: `${theme.shadows.fixed[0]}, ${theme.shadows.fixed[1]}`,
  height: `${THUMB_SIZE}px`,
  pointerEvents: 'all',
  transition: 'background 0.3s ease-in-out',
  WebkitAppearance: 'none',
  width: `${THUMB_SIZE}px`,
} as CSSProperties

const thumbStyle = recipe({
  base: {
    selectors: {
      '&::-moz-range-thumb': sliderThumbDefaultStyle,
      '&::-webkit-slider-thumb': sliderThumbDefaultStyle,
    },
  },
  defaultVariants: {
    disabled: false,
  },
  variants: {
    disabled: {
      false: {
        selectors: {
          '&::-moz-range-thumb': {
            cursor: 'grab',
          },
          '&::-webkit-slider-thumb': {
            cursor: 'grab',
          },
          '&:focus-visible::-moz-range-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
            boxShadow: theme.shadows.focusPrimary,
          },
          '&:focus-visible::-webkit-slider-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
            boxShadow: theme.shadows.focusPrimary,
          },
          '&:active::-moz-range-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
            boxShadow: theme.shadows.focusPrimary,
            cursor: 'grabbing',
          },
          '&:active::-webkit-slider-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
            boxShadow: theme.shadows.focusPrimary,
            cursor: 'grabbing',
          },
          '&:hover::-moz-range-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
          },
          '&:hover::-webkit-slider-thumb': {
            border: `1.5px solid ${theme.colors.primary.border}`,
          },
        },
      },
      true: {
        selectors: {
          '&::-moz-range-thumb': {
            cursor: 'not-allowed',
          },
          '&::-webkit-slider-thumb': {
            cursor: 'not-allowed',
          },
        },
      },
    },
    error: {
      true: {
        selectors: {
          '&:focus-visible::-moz-range-thumb': {
            border: `1.5px solid ${theme.colors.danger.border}`,
            boxShadow: theme.shadows.focusDanger,
          },
          '&:focus-visible::-webkit-slider-thumb': {
            border: `1.5px solid ${theme.colors.danger.border}`,
            boxShadow: theme.shadows.focusDanger,
          },
          '&:active::-moz-range-thumb': {
            border: `1.5px solid ${theme.colors.danger.border}`,
            boxShadow: theme.shadows.focusDanger,
            cursor: 'grabbing',
          },
          '&:active::-webkit-slider-thumb': {
            border: `1.5px solid ${theme.colors.danger.border}`,
            boxShadow: theme.shadows.focusDanger,
            cursor: 'grabbing',
          },
        },
      },
    },
  },
})

const doubleText = recipe({
  variants: {
    isDouble: {
      false: {
        alignSelf: 'flex-end',
      },
      true: {
        alignSelf: 'center',
      },
    },
    isPadded: {
      true: {
        minWidth: theme.space[5],
      },
    },
  },
})

const trackStyle = {
  appearance: 'none',
  background: 'transparent',
  border: 'transparent',
  boxShadow: 'none',
  WebkitAppearance: 'none',
} as CSSProperties

const double = style({
  appearance: 'none',
  background: 'transparent',
  outline: 'none',
  padding: 0,
  pointerEvents: 'none',
  position: 'absolute',
  selectors: {
    '&::-moz-range-track, &::-ms-track, &:focus::-webkit-slider-runnable-track': trackStyle,
  },
  width: '100%',
  inset: 0,
})

const single = recipe({
  base: {
    alignSelf: 'center',
    appearance: 'none',
    backgroundColor: theme.colors.neutral.borderWeak,
    backgroundImage: `linear-gradient(${theme.colors.primary.border}, ${theme.colors.primary.border})`,
    backgroundRepeat: 'no-repeat',
    borderRadius: theme.radii.default,
    height: theme.space[1],
    outline: 'none',
    position: 'relative',
    selectors: {
      '&::-webkit-slider-runnable-track, &::-moz-range-track': trackStyle,
    },
    width: '100%',
    inset: 0,
  },
  variants: {
    direction: {
      column: {
        alignSelf: 'baseline',
      },
      row: {},
    },
    disabled: {
      true: {
        backgroundImage: `linear-gradient(${theme.colors.primary.borderDisabled}, ${theme.colors.primary.borderDisabled})`,
      },
    },
    error: {
      true: {
        backgroundImage: `linear-gradient(${theme.colors.danger.backgroundStrong}, ${theme.colors.danger.backgroundStrong})`,
      },
    },
  },
})
const doubleWrapper = style({
  alignItems: 'center',
  alignSelf: 'center',
  display: 'flex',
  height: theme.sizing[100],
  position: 'relative',
  width: ['-webkit-fill-available', '-moz-available'],
})

const customRail = style({
  background: theme.colors.neutral.borderWeak,
  borderRadius: theme.radii.default,
  height: theme.sizing[100],
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '100%',
})

const innerRail = recipe({
  base: {
    backgroundColor: theme.colors.primary.border,
    borderRadius: theme.radii.default,
    height: '100%',
    position: 'absolute',
  },
  defaultVariants: {
    disabled: false,
    error: false,
  },
  variants: {
    disabled: {
      true: {
        backgroundColor: theme.colors.primary.borderDisabled,
      },
    },
    error: {
      true: {
        backgroundColor: theme.colors.danger.backgroundStrong,
      },
    },
  },
})

const numberInput = style({ minWidth: theme.space[5] })

export const sliderStyle = {
  leftVar,
  leftOption,
  container,
  tooltip,
  datalist,
  option,
  thumbStyle,
  doubleText,
  double,
  single,
  doubleWrapper,
  customRail,
  innerRail,
  numberInput,
}
