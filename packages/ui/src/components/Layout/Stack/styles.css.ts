import { consoleLightTheme } from '@ultraviolet/themes'
import { style } from '@vanilla-extract/css'
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { alignItemsValues, justifyContentValues } from './helpers'
import type { Breakpoint } from './types'
import { flexVar, maxWidthVar, minWidthVar, paddings, widthVar } from './variables.css'

const stack = style({
  display: 'flex',
  flex: flexVar,
  maxWidth: maxWidthVar,
  minWidth: minWidthVar,
  width: widthVar,
})

// Get the keys and sort them by their pixel value. It's important to define breakpoints priority
const orderedBreakpointKeys = Object.keys(consoleLightTheme.breakpoints).toSorted(
  (a, b) =>
    Number.parseInt(consoleLightTheme.breakpoints[a as Breakpoint], 10) -
    Number.parseInt(consoleLightTheme.breakpoints[b as Breakpoint], 10),
)

const themeBreakpoints = orderedBreakpointKeys.reduce(
  (acc, key) => ({
    ...acc,
    [key]: {
      '@media': `screen and (min-width: ${consoleLightTheme.breakpoints[key as Breakpoint]})`,
    },
  }),
  {} as Record<Breakpoint, { '@media': string }>,
)

const themeSpace = Object.values(consoleLightTheme.space)

export const responsiveProperties = defineProperties({
  conditions: themeBreakpoints,
  defaultCondition: 'xxsmall',
  properties: {
    alignItems: alignItemsValues,
    flexDirection: ['column', 'row', 'row-reverse', 'column-reverse'],
    flexWrap: ['nowrap', 'wrap', 'wrap-reverse'],
    gap: themeSpace,
    justifyContent: justifyContentValues,
    padding: paddings,
  },
  responsiveArray: ['xxsmall', 'xsmall', 'small', 'medium', 'large'],
})

export const sprinkles = createSprinkles(responsiveProperties)
export const stackStyle = { stack }
