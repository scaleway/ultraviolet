'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { actionBarStyle, rankActionBar } from './styles.css'

type ActionBarProps = CommonProps & {
  children: ReactNode
  /**
   * The position of the bar (start at 0)
   */
  rank?: number
  role?: string
}

/**
 * The ActionBar is a floating bar that appears at the bottom of a page.
 * It can be used to display important actions or information to the user, and can be configured to display a variety of different content types.
 *
 * **Note:** ActionBar is added into a portal at the end of the body element. This means that it will always be on top of other elements without `z-index`,
 * and will not be affected by the layout of the page it is on.
 */
export const ActionBar = ({
  children,
  role = 'dialog',
  rank = 0,
  className,
  style,
  'data-testid': dataTestId,
  id,
}: ActionBarProps) =>
  createPortal(
    <div
      className={cn(className, actionBarStyle.actionBar)}
      data-testid={dataTestId}
      id={id}
      role={role}
      style={{
        ...assignInlineVars({
          [rankActionBar]: `${rank}`,
        }),
        ...style,
      }}
    >
      <Stack alignItems="center" className={actionBarStyle.stackActionBar}>
        {children}
      </Stack>
    </div>,
    document.body,
  )

ActionBar.displayName = 'ActionBar'
