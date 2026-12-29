'use client'

import { consoleLightTheme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { forwardRef } from 'react'
import type { ReactNode, Ref } from 'react'
import type { CommonProps } from '../../../types'
import { mapResponsiveBreakpointKeys, mapResponsiveGap } from '../Stack/helpers'
import type { CommonLayoutProps, ResponsiveProp } from '../Stack/types'
import { rowStyle, sprinkles } from './styles.css'
import { maxWidthVar, minWidthVar, paddings, templateColumn, widthVar } from './variables.css'

type RowProps = CommonProps & {
  children: ReactNode
  templateColumns: ResponsiveProp<string>
} & CommonLayoutProps

/**
 * Row component is a wrapper for grid layout.
 */
export const Row = forwardRef(
  (
    {
      className,
      'data-testid': dataTestId,
      children,
      templateColumns,
      alignItems,
      justifyContent,
      gap,
      padding,
      width,
      minWidth,
      maxWidth,
      style,
      id,
    }: RowProps,
    ref: Ref<HTMLDivElement>,
  ) => (
    <div
      ref={ref}
      className={cn(
        className,
        rowStyle.row,
        sprinkles({
          alignItems: typeof alignItems === 'object' ? alignItems : { xxsmall: alignItems },
          gap:
            typeof gap === 'object'
              ? mapResponsiveGap(gap)
              : { xxsmall: gap ? consoleLightTheme.space[gap] : undefined },
          gridTemplateColumns: mapResponsiveBreakpointKeys(templateColumns),
          justifyContent: typeof justifyContent === 'object' ? justifyContent : { xxsmall: justifyContent },
          padding: mapResponsiveBreakpointKeys(padding),
        }),
      )}
      data-testid={dataTestId}
      id={id}
      style={{
        ...assignInlineVars({
          [widthVar]: width?.toString(),
          [maxWidthVar]: maxWidth?.toString(),
          [minWidthVar]: minWidth?.toString(),
          ...Object.keys(templateColumn).reduce(
            (acc, column) => ({
              ...acc,
              [templateColumn[column as keyof typeof templateColumn]]:
                typeof templateColumns === 'object'
                  ? templateColumns[column as keyof typeof templateColumns] || ''
                  : templateColumns,
            }),
            {},
          ),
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
    >
      {children}
    </div>
  ),
)

Row.displayName = 'Row'
