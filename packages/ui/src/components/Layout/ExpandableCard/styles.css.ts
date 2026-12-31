import { theme } from '@ultraviolet/themes'
import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

const dropableArea = style({
  borderBottom: '2px solid',
  borderColor: 'transparent',
  bottom: '-5px',
  height: theme.space['3'],
  padding: `${theme.space['0.5']} 0`,
  position: 'absolute',
  selectors: {
    '&::after': {
      border: '3px solid',
      borderColor: 'inherit',
      borderRadius: theme.radii.circle,
      bottom: '-4px',
      content: "''",
      display: 'flex',
      height: '0px',
      left: 0,
      marginLeft: `-${theme.space['0.25']}`,
      marginTop: `-${theme.space['1']}`,
      position: 'absolute',
      width: '0px',
    },
    '&[data-first="true"]': {
      top: `-${theme.space['3']}`,
    },
  },
  width: '100%',
})

const summary = recipe({
  base: {
    alignItems: 'center',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'row',
    gap: theme.space['2'],
    listStyleType: 'none',

    selectors: {
      '&[data-disabled="true"]': {
        background: theme.colors.neutral.backgroundDisabled,
        borderRadius: theme.radii.default,
        cursor: 'not-allowed',
      },
      '&:focus-visible': {
        outline: 'none',
      },
    },
  },
  variants: {
    size: {
      small: {
        padding: theme.space['1.5'],
      },
      medium: {
        padding: theme.space[2],
      },
      large: {
        padding: theme.space['3'],
      },
    },
  },
})

const stack = style({
  position: 'relative',
})

const contentFocus = style({})
const details = recipe({
  base: {
    border: `1px solid ${theme.colors.neutral.border}`,
    borderRadius: theme.radii.default,

    selectors: {
      '&[data-clicking="true"]': {
        borderColor: theme.colors.primary.border,
        boxShadow: `${theme.shadows.raised[0]}, ${theme.shadows.raised[1]}`,
      },
    },
    transition: 'border-color 0.2s ease-in-out',
    width: '100%',
  },
  variants: {
    disabled: {
      true: {},
      false: {
        selectors: {
          [`${stack}:hover > &`]: {
            borderColor: theme.colors.primary.border,
          },
          '&:has(> summary:focus-within)': {
            borderColor: theme.colors.primary.border,
            boxShadow: theme.shadows.focusPrimary,
          },
          [`&:has(> ${contentFocus} :focus-visible)`]: {
            borderColor: theme.colors.primary.border,
            boxShadow: theme.shadows.focusPrimary,
          },
          '&[open]': {
            borderColor: theme.colors.primary.border,
          },
        },
      },
    },
  },
  defaultVariants: { disabled: false },
})

const arrowIcon = style({
  transition: 'transform 0.2s ease-in-out',
  selectors: {
    [`${details.classNames.base}[open] &`]: {
      transform: 'rotate(180deg)',
    },
  },
})

const content = recipe({
  base: {
    borderTop: `1px solid ${theme.colors.neutral.border}`,
    padding: theme.space['3'],
    selectors: {
      [`${details.classNames.variants.disabled.false}[open] > &`]: {
        borderColor: theme.colors.primary.border,
      },
      [`${details.classNames.variants.disabled.true}[open] > &`]: {
        background: theme.colors.neutral.backgroundDisabled,
      },
    },
  },
  variants: {
    size: {
      small: {
        padding: theme.space['1.5'],
      },
      medium: {
        padding: theme.space[2],
      },
      large: {
        padding: theme.space['3'],
      },
    },
  },
})

const dragIconContainer = style({
  cursor: 'grab',
  height: '100%',
  opacity: 0,
  paddingTop: `calc(${theme.space['3']} + 2px)`,

  selectors: {
    '&:active': {
      cursor: 'grabbing',
      opacity: 1,
    },
    '&:focus-within': {
      opacity: 1,
    },
    '&[data-visible="true"]': {
      opacity: 1,
    },
  },
  transition: 'opacity 0.2s ease-in-out',
})
export const expandableCardStyle = {
  dropableArea,
  summary,
  stack,
  details,
  arrowIcon,
  content,
  contentFocus,
  dragIconContainer,
}
