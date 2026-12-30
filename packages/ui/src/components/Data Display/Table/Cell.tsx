'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import type { ReactNode } from 'react'
import type { Color } from '../../../theme'
import type { CommonProps } from '../../../types'
import { useColumnProvider } from '../List/ColumnProvider'
import { useTableContext } from './TableContext'
import { tableStyle } from './styles.css'
import { maxWidthCell, minWidthCell, widthCell } from './variables.css'

type Align = 'left' | 'center' | 'right'

type CellProps = CommonProps & {
  children?: ReactNode
  colSpan?: number
  rowSpan?: number
  sentiment?: Color
  align?: Align
}

export const Cell = ({
  children,
  className,
  colSpan,
  rowSpan,
  sentiment,
  align = 'left',
  id,
  'data-testid': dataTestId,
  style,
}: CellProps) => {
  const context = useColumnProvider()
  const { size } = useTableContext()

  return (
    <td
      align={align}
      className={cn(className, tableStyle.cell({ align, sentiment, size }))}
      colSpan={colSpan}
      rowSpan={rowSpan}
      data-testid={dataTestId}
      id={id}
      style={{
        ...assignInlineVars({
          [widthCell]: context?.width ?? 'auto',
          [minWidthCell]: context?.minWidth ?? 'auto',
          [maxWidthCell]: context?.maxWidth ?? 'none',
        }),
        ...style,
      }}
    >
      {children}
    </td>
  )
}

Cell.displayName = 'Table.Cell'
