'use client'

import { cn } from '@ultraviolet/utils'
import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { Item } from './Item'
import { stepListStyle } from './styles.css'

type StepListProps = CommonProps & {
  children: ReactNode
}

/**
 * StepList component is used to display a list of steps.
 * @experimental This component is experimental and may be subject to breaking changes in the future.
 */
export const StepList = ({ children, className, id, style, 'data-testid': dataTestId }: StepListProps) => (
  <ul className={cn(className, stepListStyle.steps)} data-testid={dataTestId} id={id} style={style}>
    {children}
  </ul>
)

StepList.displayName = 'StepList'
StepList.Item = Item
