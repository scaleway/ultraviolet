'use client'

import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { Item } from './components/Item'
import { breadcrumbsStyle } from './styles.css'

type BreadcrumbsProps = CommonProps & {
  children: ReactNode
}

/**
 * Breadcrumbs component is used to display a navigation path with links to the parent pages.
 */
export const Breadcrumbs = ({ children, className, id, 'data-testid': dataTestId, style }: BreadcrumbsProps) => (
  <nav aria-label="breadcrumb" className={className} data-testid={dataTestId} id={id} style={style}>
    <ol className={breadcrumbsStyle.breadcrumbs}>{children}</ol>
  </nav>
)

Breadcrumbs.displayName = 'Breadcrumbs'
Breadcrumbs.Item = Item
