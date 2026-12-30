'use client'

import { theme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import type { ExtendedColor } from '../../../theme'
import type { CommonProps } from '../../../types'
import { SIZES } from './constants'
import { loaderStyle } from './styles.css'

const VIEWBOX_WIDTH = 100
const VIEWBOX_HEIGHT = 100
const HALF_VIEWBOX_WIDTH = VIEWBOX_WIDTH / 2
const HALF_VIEWBOX_HEIGHT = VIEWBOX_HEIGHT / 2

type LoaderProps = CommonProps & {
  active?: boolean
  sentiment?: ExtendedColor
  percentage?: number
  size?: keyof typeof SIZES
  /**
   * Label should be defined for accessibility, to indicate what is loading
   */
  label?: string
}

/**
 * Loader is a circular progress indicator that can be used to indicate that an action is being performed.
 */
export const Loader = ({
  percentage = 20,
  size = 'xlarge',
  sentiment = 'primary',
  active = false,
  label = 'Loading',
  id,
  className,
  'data-testid': dataTestId,
  style,
}: LoaderProps) => {
  const circleRadius = HALF_VIEWBOX_HEIGHT - 8
  const boundedPercentage = Math.min(Math.max(percentage, 0), 100) / 100
  const circleDiameter = Math.PI * 2 * circleRadius

  return (
    <svg
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={percentage}
      aria-valuetext={`${percentage}%`}
      className={cn(className, active ? loaderStyle.loader : undefined)}
      data-testid={dataTestId}
      id={id}
      role="progressbar"
      style={{
        height: theme.sizing[SIZES[size]],
        width: theme.sizing[SIZES[size]],
        ...style,
      }}
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
    >
      <circle
        className={loaderStyle.circle}
        cx={HALF_VIEWBOX_WIDTH}
        cy={HALF_VIEWBOX_HEIGHT}
        fill="none"
        r={circleRadius}
        strokeWidth={16}
      />
      <circle
        className={loaderStyle.loaderCircleAnimation}
        cx={HALF_VIEWBOX_WIDTH}
        cy={HALF_VIEWBOX_HEIGHT}
        fill="none"
        r={circleRadius}
        stroke={
          sentiment === 'black' || sentiment === 'white'
            ? theme.colors.other.monochrome[sentiment].background
            : theme.colors[sentiment]?.backgroundStrong
        }
        strokeDasharray={circleDiameter}
        strokeDashoffset={(1 - boundedPercentage) * circleDiameter}
        strokeLinecap="round"
        strokeWidth={16}
      />
    </svg>
  )
}

Loader.displayName = 'Loader'
