import { consoleLightTheme } from '@ultraviolet/themes'
import type { CSSProperties } from 'react'
import type { Breakpoint, Space, ToNumber } from './types'

// It will give a rem value for each breakpoint key
// Ex: gap={{ small: 2, xsmall: 1 }} => { small: '0.5rem', xsmall: '0.25rem' }
export const mapResponsiveGap = (object?: Partial<Record<Breakpoint, Space | ToNumber<Space>>>) =>
  object
    ? Object.keys(object).reduce(
        (acc, key) => ({
          ...acc,
          [key]: consoleLightTheme.space[object[key as keyof typeof object] as Space],
        }),
        {},
      )
    : {}

export const mapResponsiveBreakpointKeys = <Value>(
  value?: Value | Partial<Record<Breakpoint, Value>>,
): Partial<Record<Breakpoint, Breakpoint>> | undefined => {
  if (value === undefined) {
    return undefined
  }

  if (typeof value === 'object' && value !== null) {
    return Object.keys(value).reduce<Partial<Record<Breakpoint, Breakpoint>>>(
      (acc, key) => ({
        ...acc,
        [key]: key,
      }),
      {},
    )
  }

  return { xxsmall: 'xxsmall' }
}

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
