'use client'

import { cn } from '@ultraviolet/utils'
import type { CommonProps } from '../../../types'
import { Block } from './Block'
import { Blocks } from './Blocks'
import { BoxWithIcon } from './BoxWithIcon'
import { Donut } from './Donut'
import { Line } from './Line'
import { List } from './List'
import { Slider } from './Slider'
import { Square } from './Square'
import { skeletonStyle } from './styles.css'

const variants = {
  block: Block,
  blocks: Blocks,
  box: BoxWithIcon,
  donut: Donut,
  line: Line,
  list: List,
  slider: Slider,
  square: Square,
} as const

type SkeletonVariant = keyof typeof variants

type SkeletonProps = CommonProps & {
  variant?: SkeletonVariant
  length?: number
  col?: number
  'aria-label'?: string
}

/**
 * Skeleton component is used to indicate that the data is loading.
 * It is used to provide a better user experience by showing a temporary placeholder reflecting the dimensions of the
 * content that will eventually be loaded on the screen.
 */
export const Skeleton = ({
  variant = 'blocks',
  length,
  col,
  className,
  'aria-label': ariaLabel,
  'data-testid': dataTestId,
  id,
  style,
}: SkeletonProps) => {
  const Component = variants[variant]

  return (
    <div
      aria-busy
      aria-label={ariaLabel}
      aria-live="polite"
      className={cn(className, skeletonStyle.container)}
      data-testid={dataTestId}
      id={id}
      style={style}
    >
      <Component col={col} length={length} />

      <div className={skeletonStyle.highlight} />
    </div>
  )
}

Skeleton.displayName = 'Skeleton'

export const skeletonTypes = Object.keys(variants) as SkeletonVariant[]
