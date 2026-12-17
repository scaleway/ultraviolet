import type { UltravioletUITheme } from '@ultraviolet/themes'
import type { ComponentPropsWithoutRef, ComponentPropsWithRef, CSSProperties, ElementType } from 'react'
import type { alignItemsValues, justifyContentValues } from './helpers'

type MainProps<E extends ElementType> = {
  as?: E
  ref?: ComponentPropsWithRef<E>['ref']
}

type PropsToOmit<E extends ElementType, P> = keyof (MainProps<E> & P)

export type PolymorphicComponentProps<E extends ElementType, P> = P &
  MainProps<E> &
  Omit<ComponentPropsWithoutRef<E>, PropsToOmit<E, P>>

export type Breakpoint = keyof UltravioletUITheme['breakpoints']
export type Space = keyof UltravioletUITheme['space']

export type ResponsiveProp<T> = T | Partial<Record<Breakpoint, T>>

// convert union type string into same union type in number
export type ToNumber<T extends string> = T extends `${infer N extends number}` ? N : never

export type AlignItemsType = (typeof alignItemsValues)[number]

export type JustifyContentType = (typeof justifyContentValues)[number]

export type CommonLayoutProps = {
  gap?: ResponsiveProp<keyof UltravioletUITheme['space'] | ToNumber<keyof UltravioletUITheme['space']>>
  alignItems?: ResponsiveProp<AlignItemsType>
  justifyContent?: ResponsiveProp<JustifyContentType>
  padding?: ResponsiveProp<CSSProperties['padding']>
  width?: CSSProperties['width']
  maxWidth?: CSSProperties['maxWidth']
  minWidth?: CSSProperties['minWidth']
  style?: CSSProperties
  className?: string
  'data-testid'?: string
  id?: string
}
