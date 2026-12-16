'use client'

import { consoleLightTheme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { forwardRef, useMemo } from 'react'
import type { CSSProperties, ElementType, PropsWithChildren, ReactElement } from 'react'
import { mapResponsiveBreakpointKeys, mapResponsiveGap } from './helpers'
import type { CommonLayoutProps, PolymorphicComponentProps, ResponsiveProp } from './types'
import { sprinkles, stackStyle } from './styles.css'
import { flexVar, maxWidthVar, minWidthVar, paddings, widthVar } from './variables.css'

type OwnStackProps = {
  direction?: ResponsiveProp<'row' | 'column' | 'row-reverse' | 'column-reverse'>
  wrap?: ResponsiveProp<boolean | CSSProperties['flexWrap']>
  flex?: CSSProperties['flex']
} & CommonLayoutProps

export type StackProps<T extends ElementType = 'div'> = PolymorphicComponentProps<T, OwnStackProps>

/**
 * We can't easily type a GenericComponent with forwardRef
 * https://stackoverflow.com/questions/58469229/react-with-typescript-generics-while-using-react-forwardref
 * will be remove when react will drop support of forwardRef into react 20.
 */
// oxlint-disable-next-line typescript-eslint/no-explicit-any
const IStack = forwardRef<any, PropsWithChildren<StackProps>>(
  (
    {
      gap,
      direction = 'column',
      alignItems,
      justifyContent,
      wrap,
      className,
      children,
      id,
      padding,
      'data-testid': dataTestId,
      width,
      maxWidth,
      minWidth,
      flex,
      as,
      style,
      ...props
    },
    ref,
  ) => {
    const wrapValue = useMemo(() => {
      if (typeof wrap === 'boolean') {
        return wrap ? 'wrap' : 'nowrap'
      }

      if (typeof wrap === 'object') {
        return Object.keys(wrap).reduce(
          (acc, key) => ({
            ...acc,
            [key]: wrap[key as keyof typeof wrap] ? 'wrap' : 'nowrap',
          }),
          {},
        )
      }

      return wrap
    }, [wrap])

    const Component = as ?? 'div'

    const sprinkleClassName = sprinkles({
      alignItems: typeof alignItems === 'object' ? alignItems : { xxsmall: alignItems },
      flexDirection: typeof direction === 'object' ? direction : { xxsmall: direction },
      flexWrap: typeof wrapValue === 'object' ? wrapValue : { xxsmall: wrapValue },
      gap:
        typeof gap === 'object' ? mapResponsiveGap(gap) : { xxsmall: gap ? consoleLightTheme.space[gap] : undefined },
      justifyContent: typeof justifyContent === 'object' ? justifyContent : { xxsmall: justifyContent },
      padding: mapResponsiveBreakpointKeys(padding),
    })

    return (
      <Component
        className={cn(className, stackStyle.stack, sprinkleClassName)}
        data-testid={dataTestId}
        id={id}
        ref={ref}
        style={{
          ...assignInlineVars({
            [widthVar]: width?.toString(),
            [maxWidthVar]: maxWidth?.toString(),
            [minWidthVar]: minWidth?.toString(),
            [flexVar]: flex?.toString(),
            ...Object.keys(paddings).reduce(
              (acc, localPadding) => ({
                ...acc,
                [paddings[localPadding as keyof typeof paddings]]:
                  typeof padding === 'object' ? padding[localPadding as keyof typeof paddings] || '' : padding,
              }),
              {},
            ),
          }),
          ...style,
        }}
        {...props}
      >
        {children}
      </Component>
    )
  },
)

IStack.displayName = 'Stack'

export const Stack = IStack as <T extends ElementType = 'div'>(props: StackProps<T>) => ReactElement
