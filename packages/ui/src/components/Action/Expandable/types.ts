import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'

export type ExpandableProps = CommonProps & {
  /**
   * The content to display
   */
  children: ReactNode
  /**
   * To display or not the content
   */
  opened?: boolean
  /**
   * The minimum height of the content
   */
  minHeight?: number | string
  /**
   * The duration of the animation in ms. If set to 0, the animation will be disabled.
   */
  animationDuration?: number
}
