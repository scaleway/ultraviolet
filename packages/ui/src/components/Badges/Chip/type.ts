import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'

export type ChipType = CommonProps & {
  children: ReactNode
  size?: 'medium' | 'large'
  disabled?: boolean
  active?: boolean
  onClick?: (active: boolean) => void
  onClose?: () => void
  /**
   * Close button accessible label, rendered as a `VisuallyHidden` content
   */
  closeAccessibleLabel?: string
}
