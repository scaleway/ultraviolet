import { consoleLightTheme } from '@ultraviolet/themes'
import type { CSSProperties } from 'react'
import type { ToNumber } from './types'

// It will give a rem value for each breakpoint key
// Ex: gap={{ small: 2, xsmall: 1 }} => { small: '0.5rem', xsmall: '0.25rem' }
export const mapRepsonsiveGap = (
  object?: Partial<
    Record<
      keyof typeof consoleLightTheme.breakpoints,
      keyof typeof consoleLightTheme.space | ToNumber<keyof typeof consoleLightTheme.space>
    >
  >,
) =>
  object
    ? Object.keys(object).reduce(
        (acc, key) => ({
          ...acc,
          [key]: consoleLightTheme.space[object[key as keyof typeof object] as keyof typeof consoleLightTheme.space],
        }),
        {},
      )
    : {}

export const justifyContentValues: CSSProperties['justifyContent'][] = [
  'normal',
  'center',
  'start',
  'end',
  'flex-start',
  'flex-end',
  'left',
  'right',
  'space-between',
  'space-around',
  'space-evenly',
  'stretch',
] as const

export const alignItemsValues: CSSProperties['alignItems'][] = [
  'normal',
  'stretch',
  'center',
  'start',
  'end',
  'flex-start',
  'flex-end',
  'self-start',
  'self-end',
  'baseline',
  'first baseline',
  'last baseline',
  'safe center',
  'unsafe center',
] as const
