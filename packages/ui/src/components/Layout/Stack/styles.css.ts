import { consoleLightTheme } from '@ultraviolet/themes'
import { style } from '@vanilla-extract/css'
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { alignItemsValues, justifyContentValues } from './helpers'
import { flexVar, maxWidthVar, minWidthVar, paddings, widthVar } from './variables.css'

const stack = style({
  '@media': {
    [`screen and (min-width: ${consoleLightTheme.breakpoints.xlarge})`]: {
      padding: paddings.xlarge,
    },
    [`screen and (min-width: ${consoleLightTheme.breakpoints.large}) and (max-width: ${consoleLightTheme.breakpoints.xlarge})`]:
      {
        padding: paddings.large,
      },
    [`screen and (min-width: ${consoleLightTheme.breakpoints.medium}) and (max-width: ${consoleLightTheme.breakpoints.large})`]:
      {
        padding: paddings.medium,
      },
    [`screen and (min-width: ${consoleLightTheme.breakpoints.small}) and (max-width: ${consoleLightTheme.breakpoints.medium})`]:
      {
        padding: paddings.small,
      },
    [`screen and (min-width: ${consoleLightTheme.breakpoints.xsmall}) and (max-width: ${consoleLightTheme.breakpoints.small})`]:
      {
        padding: paddings.xsmall,
      },
    [`screen and (min-width: ${consoleLightTheme.breakpoints.xxsmall}) and (max-width: ${consoleLightTheme.breakpoints.xsmall})`]:
      {
        padding: paddings.xxsmall,
      },
  },
  display: 'flex',
  flex: flexVar,
  maxWidth: maxWidthVar,
  minWidth: minWidthVar,
  width: widthVar,
})

// Get the keys and sort them by their pixel value. It's important to define breakpoints priority
const orderedBreakpointKeys = Object.keys(consoleLightTheme.breakpoints).toSorted(
  (a, b) =>
    Number.parseInt(consoleLightTheme.breakpoints[a as keyof typeof consoleLightTheme.breakpoints], 10) -
    Number.parseInt(consoleLightTheme.breakpoints[b as keyof typeof consoleLightTheme.breakpoints], 10),
)

const themeBreakpoints = orderedBreakpointKeys.reduce(
  (acc, key) => ({
    ...acc,
    [key]: {
      '@media': `screen and (min-width: ${consoleLightTheme.breakpoints[key as keyof typeof consoleLightTheme.breakpoints]})`,
    },
  }),
  {} as Record<keyof typeof consoleLightTheme.breakpoints, { '@media': string }>,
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
  },
  responsiveArray: ['xxsmall', 'xsmall', 'small', 'medium', 'large'],
})

export const sprinkles = createSprinkles(responsiveProperties)
export const stackStyle = { stack }
