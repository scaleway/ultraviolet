'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { separatorStyle, thicknessSeparator } from './styles.css'

type SeparatorProps = CommonProps & {
  direction?: 'horizontal' | 'vertical'
  sentiment?: 'danger' | 'info' | 'neutral' | 'primary' | 'secondary' | 'success' | 'warning'
  thickness?: number
  /**
   * @private
   */
  'data-flip-id'?: string
  'aria-hidden'?: boolean
  children?: ReactNode
}

/**
 * Separator component used to separate content with a horizontal or vertical line.
 */
export const Separator = ({
  direction = 'horizontal',
  thickness = 1,
  sentiment = 'neutral',
  className,
  id,
  'data-testid': dataTestId,
  'data-flip-id': flipId,
  'aria-hidden': ariaHidden,
  children,
  style,
}: SeparatorProps) =>
  children ? (
    <div
      aria-orientation={direction}
      className={cn(className, separatorStyle.iconWraper({ direction, sentiment }))}
      data-testid={dataTestId}
      id={id}
      data-flip-id={flipId}
      role="separator"
      style={style}
      aria-hidden={ariaHidden}
    >
      <hr
        className={separatorStyle.hr({ direction, hasIcon: true, sentiment })}
        style={assignInlineVars({
          [thicknessSeparator]: `${thickness}px`,
        })}
      />
      {children}
      <hr
        className={separatorStyle.hr({ direction, hasIcon: true, sentiment })}
        style={assignInlineVars({
          [thicknessSeparator]: `${thickness}px`,
        })}
      />
    </div>
  ) : (
    <hr
      aria-orientation={direction}
      className={cn(className, separatorStyle.hr({ direction, sentiment }))}
      data-testid={dataTestId}
      id={id}
      data-flip-id={flipId}
      style={{
        ...assignInlineVars({
          [thicknessSeparator]: `${thickness}px`,
        }),
        ...style,
      }}
      aria-hidden={ariaHidden}
    />
  )

Separator.displayName = 'Separator'
