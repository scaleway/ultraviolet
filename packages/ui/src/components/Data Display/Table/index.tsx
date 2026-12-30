'use client'

import { cn } from '@ultraviolet/utils'
import { forwardRef } from 'react'
import type { CommonProps } from '../../../types'
import { Body } from './Body'
import { Cell } from './Cell'
import { Header } from './Header'
import { HeaderCell } from './HeaderCell'
import { HeaderRow } from './HeaderRow'
import { Row } from './Row'
import { SelectBar } from './SelectBar'
import { SkeletonRows } from './SkeletonRows'
import { TableContainer } from './TableContainer'
import { TableProvider, useTableContext } from './TableContext'
import type { TableProviderProps } from './TableContext'
import type { ColumnProps } from './types'
import { tableStyle } from './styles.css'

// type OptionalKeys<T> = {
//   [K in keyof T]: {} extends Pick<T, K> ? K : never
// }[keyof T]

// type OptionalOnly<T> = Pick<T, OptionalKeys<T>>

// Note: Get type optional from omit values
type TableProps = CommonProps &
  Omit<
    TableProviderProps,
    'selectable' | 'loading' | 'bordered' | 'stripped' | 'autoCollapse' | 'columns' | 'expandButton'
  > & {
    selectable?: boolean
    /**
     * Set it to true if you want to display a placeholder during loading
     */
    loading?: boolean
    bordered?: boolean
    stripped?: boolean
    expandable?: boolean
    /**
     * Auto collapse is collapsing expandable row when another is expanding
     */
    autoCollapse?: boolean
    expandButton?: boolean
    columns: ColumnProps[]
    size?: 'small' | 'medium' | 'large'
    highlightHeader?: boolean
  }

export const BaseTable = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      selectable = false,
      expandable = false,
      children,
      columns,
      loading,
      bordered = false,
      stripped = false,
      autoCollapse = false,
      onSelectedChange,
      className,
      'data-testid': dataTestId,
      style,
      id,
      highlightHeader,
      size = 'medium',
    },
    ref,
  ) => (
    <TableProvider
      autoCollapse={autoCollapse}
      bordered={bordered}
      columns={columns}
      expandButton={expandable}
      onSelectedChange={onSelectedChange}
      selectable={selectable}
      stripped={stripped}
      size={size}
    >
      <TableContainer>
        <table
          className={cn(
            className,
            tableStyle.table,
            stripped ? tableStyle.stripped : '',
            bordered ? tableStyle.bordered : '',
          )}
          data-testid={dataTestId}
          id={id}
          ref={ref}
          style={style}
        >
          <Header highlighted={highlightHeader}>
            <HeaderRow hasSelectAllColumn={selectable}>
              {columns.map((column, index) => (
                <HeaderCell
                  align={column.align}
                  info={column.info}
                  isOrdered={column.isOrdered}
                  key={`header-column-${index}`}
                  maxWidth={column.maxWidth}
                  minWidth={column.minWidth}
                  onOrder={column.onOrder}
                  orderDirection={column.orderDirection}
                  width={column.width}
                >
                  {column.label}
                </HeaderCell>
              ))}
            </HeaderRow>
          </Header>
          {loading ? (
            <Body>
              <SkeletonRows cols={columns.length} rows={5} selectable={selectable} />
            </Body>
          ) : (
            children
          )}
        </table>
      </TableContainer>
    </TableProvider>
  ),
)

BaseTable.displayName = 'Table'

/**
 * Table is a component that displays data in a tabular format.
 */
export const Table = Object.assign(BaseTable, {
  Body,
  Cell,
  Row,
  SelectBar,
  useTableContext,
})
