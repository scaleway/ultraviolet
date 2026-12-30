'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { Row } from '../../../components/Layout/Row'
import type { CommonProps } from '../../../types'
import { InfoTableContext } from '../Context'
import { infoTableStyle, rowWidth } from '../styles.css'

type RowProps = CommonProps & {
  children: ReactNode
  templateColumns: string
}

export const InfoTableRow = ({
  children,
  templateColumns,
  style,
  id,
  className,
  'data-testid': dataTestId,
}: RowProps) => {
  const { width, size } = useContext(InfoTableContext)

  return (
    <Row
      className={cn(infoTableStyle.row({ size }), className)}
      id={id}
      data-testid={dataTestId}
      style={{
        ...assignInlineVars({
          [rowWidth]: width ?? '100%',
        }),
        ...style,
      }}
      templateColumns={templateColumns}
      gap={2}
    >
      {children}
    </Row>
  )
}
InfoTableRow.displayName = 'Infotable.Row'
