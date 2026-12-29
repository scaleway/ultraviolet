'use client'

import { cn } from '@ultraviolet/utils'
import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { Card, Text } from '../../components'
import type { CommonProps } from '../../types'
import { InfoTableCell } from './components/Cell'
import { CellWithCopyButton } from './components/CellWithCopyButton'
import { InfoTableRow } from './components/Row'
import { InfoTableContext } from './Context'
import { infoTableStyle } from './styles.css'

type InfoTableProps = CommonProps & {
  children: ReactNode
  width?: string
  size?: 'small' | 'large'
  header?: ReactNode
}

/**
 * Use this component to display offers.
 * Create rows with `InfoTable.Row` and place cells within each row using `InfoTable.Cell`.
 */
const BaseInfoTable = ({
  children,
  width,
  className,
  id,
  style,
  'data-testid': dataTestId,
  header,
  size = 'large',
}: InfoTableProps) => {
  const value = useMemo(() => ({ width, size }), [width, size])

  return (
    <InfoTableContext.Provider value={value}>
      {header ? (
        <Card
          className={infoTableStyle.card[size]}
          header={
            typeof header === 'string' ? (
              <Text
                as="h2"
                prominence="strong"
                sentiment="neutral"
                variant={size === 'small' ? 'headingSmall' : 'heading'}
              >
                {header}
              </Text>
            ) : (
              header
            )
          }
        >
          <dl className={cn(className, infoTableStyle.dl)} data-testid={dataTestId} id={id} style={style}>
            {children}
          </dl>
        </Card>
      ) : (
        <dl className={cn(className, infoTableStyle.dl)} data-testid={dataTestId} id={id} style={style}>
          {children}
        </dl>
      )}
    </InfoTableContext.Provider>
  )
}

BaseInfoTable.displayName = 'Infotable'

export const InfoTable = Object.assign(BaseInfoTable, {
  Row: InfoTableRow,
  Cell: InfoTableCell,
  CellWithCopyButton,
})
