import { consoleLightTheme } from '@ultraviolet/themes'
import { style } from '@vanilla-extract/css'
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { alignItemsValues, justifyContentValues } from '../Stack/helpers'
import type { Breakpoint } from '../Stack/types'
import { maxWidthVar, minWidthVar, paddings, templateColumn, widthVar } from './variables.css'

const row = style({
  display: 'grid',
  width: widthVar,
  minWidth: minWidthVar,
  maxWidth: maxWidthVar,
})

const breakpoints = Object.keys(consoleLightTheme.breakpoints) as Breakpoint[]

// Get the keys and sort them by their pixel value. It's important to define breakpoints priority
const orderedBreakpointKeys = breakpoints.toSorted(
  (a, b) =>
    Number.parseInt(consoleLightTheme.breakpoints[a], 10) - Number.parseInt(consoleLightTheme.breakpoints[b], 10),
)

const themeBreakpoints = orderedBreakpointKeys.reduce(
  (acc, key) => ({
    ...acc,
    [key]: {
      '@media': `screen and (min-width: ${consoleLightTheme.breakpoints[key]})`,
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
    gap: themeSpace,
    gridTemplateColumns: templateColumn,
    justifyContent: justifyContentValues,
    padding: paddings,
  },
  responsiveArray: ['xxsmall', 'xsmall', 'small', 'medium', 'large'],
})

export const sprinkles = createSprinkles(responsiveProperties)

export const rowStyle = { row }
