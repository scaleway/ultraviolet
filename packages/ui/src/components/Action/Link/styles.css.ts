import { theme } from '@ultraviolet/themes'
import { globalStyle, style, styleVariants } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import type { LinkProminence, LinkSentiment } from './constants'
import { PROMINENCES, SENTIMENTS } from './constants'
import { globalAlertStyle } from '../../Feedback/GlobalAlert/styles.css'

const TRANSITION_DURATION = 250

function getOutlineColor(sentiment: LinkSentiment, prominence: LinkProminence) {
  if (prominence === 'strong' && sentiment === 'neutral') {
    return theme.colors.other.monochrome.black.border
  }

  if (prominence === 'strong' && sentiment === 'warning') {
    return theme.colors.warning.border
  }

  if (prominence === 'strong') {
    return theme.colors.other.monochrome.white.border
  }

  if (sentiment === 'neutral' && prominence === 'default') {
    return theme.colors.neutral.borderStronger
  }

  return theme.colors[sentiment].border
}

function getLinkStyle(sentiment: LinkSentiment, prominence: LinkProminence) {
  if (prominence === 'stronger' && sentiment === 'neutral') {
    return {
      color: theme.colors.neutral.textStronger,
      selectors: {
        '&:hover, &:focus': {
          color: theme.colors.neutral.textStrongerHover,
        },
        '&:focus-visible': {
          outline: `2px solid ${theme.colors.other.monochrome.white.border}`,
          borderRadius: theme.radii.default,
          outlineOffset: theme.space['0.25'],
        },
      },
    }
  }

  const definedProminence = prominence === 'strong' ? 'Strong' : ''
  const text = `text${definedProminence}` as const
  const textHover = `text${definedProminence}Hover` as const
  const outlineColor = getOutlineColor(sentiment, prominence)

  return {
    color: theme.colors[sentiment][text] ?? theme.colors.neutral.text,
    selectors: {
      '&:hover, &:focus': {
        color: theme.colors[sentiment][textHover],
      },
      '&:focus-visible': {
        borderRadius: theme.radii.default,
        outline: `2px solid ${outlineColor}`,
        outlineOffset: theme.space[0.25],
      },
    },
  }
}

function makeVariant(variant: 'captionStrong' | 'bodySmallStrong' | 'bodyStrong') {
  return {
    fontSize: theme.typography[variant].fontSize,
    fontFamily: theme.typography[variant].fontFamily,
    fontWeight: theme.typography[variant].weight,
    letterSpacing: theme.typography[variant].letterSpacing,
    lineHeight: theme.typography[variant].lineHeight,
  }
}

const linkSize = styleVariants({
  xsmall: makeVariant('captionStrong'),
  small: makeVariant('bodySmallStrong'),
  large: makeVariant('bodyStrong'),
})

const link = recipe({
  base: {
    border: 'none',
    padding: 0,
    textDecoration: 'underline 1px dotted',
    textUnderlineOffset: '3px',
    position: 'relative',
    cursor: 'pointer',
    selectors: {
      '&:hover, &:active': {
        textDecoration: 'underline',
      },
      '&:active': {
        textDecorationThickness: '2px',
      },
    },
  },
  variants: {
    sentiment: {
      primary: {},
      success: {},
      warning: {},
      danger: {},
      neutral: {},
      info: {},
    },
    prominence: {
      default: {
        selectors: {
          '&[target="_blank"]:is(:visited, :visited:hover, :visited:focus, :visited:active)': {
            color: theme.colors.secondary.text,
          },
        },
      },
      strong: {},
      stronger: {},
      weak: {},
    },
    oneLine: {
      true: {
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        display: 'block',
      },
      false: {
        width: 'fit-content',
      },
    },
    size: linkSize,
  },
  compoundVariants: SENTIMENTS.flatMap(sentiment =>
    PROMINENCES.flatMap(prominence => [
      {
        variants: {
          sentiment,
          prominence,
        },
        style: getLinkStyle(sentiment, prominence),
      },
    ]),
  ),
  defaultVariants: {
    prominence: 'default',
    oneLine: false,
    size: 'large',
  },
})

const defaultLink = style({
  selectors: {
    [`${globalAlertStyle.container['danger']} &`]: {
      color: theme.colors.danger.textStrong,
    },
    [`${globalAlertStyle.container['info']} &`]: {
      color: theme.colors.info.textStrong,
    },
    [`${globalAlertStyle.container['promotional']} &`]: {
      color: theme.colors.primary.textStrong,
    },
  },
})

const iconLeft = style({
  marginRight: theme.space[0.5],
  transition: `transform ${TRANSITION_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`, // easeOutQuint
  selectors: {
    [`${defaultLink}:hover &, ${defaultLink}:focus &`]: {
      transform: `translate(${theme.space['0.25']}, 0)`,
    },
  },
})

const iconRight = style({
  marginLeft: theme.space[0.5],
  transition: `transform ${TRANSITION_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`, // easeOutQuint
  selectors: {
    [`${defaultLink}:hover &, ${defaultLink}:focus &`]: {
      transform: `translate(calc(${theme.space['0.25']}*-1), 0)`, // Use calc() instead of simply "-" because theme.space[0.25] is a var()
    },
  },
})

globalStyle(`${linkSize['small']} svg`, {
  marginBottom: theme.space[0.25],
})

globalStyle(`${linkSize['large']} svg`, {
  marginBottom: theme.space[0.5],
})

// Safari issue when something is inside an anchor
globalStyle(`${defaultLink} > * `, {
  pointerEvents: 'none',
})

export const linkStyle = {
  link,
  defaultLink,
  iconLeft,
  iconRight,
}
