'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { Label } from '../../Typography/Label'
import { Text } from '../../Typography/Text'
import type { PROGRESS_BAR_SENTIMENTS } from './constants'
import { progressBarStyle } from './styles.css'
import { percentageValue } from './variables.css'

type ProgressBarProps = CommonProps & {
  sentiment?: (typeof PROGRESS_BAR_SENTIMENTS)[number]
  value?: number
  showProgress?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
  max?: number
  size?: 'small' | 'medium' | 'large'
  label?: string
  labelDescription?: ReactNode
  direction?: 'column' | 'row'
  /** Put ProgressBar in a loading state */
  progress?: boolean
  'aria-labelledby'?: string
  'aria-label'?: string
}

/**
 * Progress bar component to display progress of a task. Can be used to display progress of a form or a loading state.
 */
export const ProgressBar = ({
  progress = false,
  value = 0,
  sentiment = 'primary',
  className,
  'data-testid': dataTestId,
  id,
  showProgress = false,
  prefix,
  suffix = '%',
  max = 100,
  label,
  size = 'medium',
  labelDescription,
  direction = 'column',
  'aria-labelledby': ariaLabelledBy,
  'aria-label': ariaLabel,
  style,
}: ProgressBarProps) => {
  const computedValue = suffix === '%' ? (100 * value) / max : value

  return (
    <Stack alignItems="center" direction={direction} gap={direction === 'column' ? 1 : 2}>
      {direction === 'column' && (label || showProgress) ? (
        <Stack direction="row" justifyContent={!label && showProgress ? 'right' : 'space-between'} width="100%">
          <Label labelDescription={labelDescription} size="medium">
            {label}
          </Label>
          {showProgress ? (
            <Text as="label" placement="right" sentiment="neutral" variant="bodySmall">
              {prefix}
              {computedValue}
              {suffix}
            </Text>
          ) : null}
        </Stack>
      ) : null}

      {direction === 'row' && label ? (
        <Label labelDescription={labelDescription} size="medium">
          {label}
        </Label>
      ) : null}

      <div
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={value}
        className={cn(className, progressBarStyle.container({ size }))}
        data-testid={dataTestId}
        id={id}
        role="progressbar"
        style={style}
      >
        {progress ? (
          <div className={progressBarStyle.progressBar} />
        ) : (
          <div
            className={progressBarStyle.filledBarSentiments[sentiment]}
            style={assignInlineVars({
              [percentageValue]: `${(100 * Math.max(0, Math.min(max, value))) / max}%`,
            })}
          />
        )}
      </div>
      {showProgress && direction === 'row' ? (
        <Stack direction="row" gap={1} width="fit-content">
          <Text
            as="label"
            className={progressBarStyle.customText[suffix ? 'withSuffix' : 'noSuffix']}
            sentiment="neutral"
            variant="bodySmall"
          >
            {prefix}
            {computedValue}
            {suffix}
          </Text>
        </Stack>
      ) : null}
    </Stack>
  )
}

ProgressBar.displayName = 'ProgressBar'
