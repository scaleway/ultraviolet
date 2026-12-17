import { MinusIcon } from '@ultraviolet/icons/MinusIcon'
import { PlusIcon } from '@ultraviolet/icons/PlusIcon'
import { isNullOrUndefined } from '@ultraviolet/utils'
import { useCallback, useMemo } from 'react'
import { Button } from '../../../Action/Button'
import { Stack } from '../../../Layout/Stack'
import type { ControlsProps } from '../types'
import { numberInputStyle } from '../styles.css'

export const Controls = ({
  controls,
  direction,
  size,
  localRef,
  inputId,
  max,
  min,
  isDisabledOrReadOnly,
  value,
  label,
}: ControlsProps) => {
  const isUp = direction === 'up'

  const isDisabled = useMemo(() => {
    if (isNullOrUndefined(value) || Number.isNaN(value)) {
      return false
    }

    const bound = isUp ? max : min
    const boundValue = typeof bound === 'number' ? bound : Number(bound)

    return isUp ? value >= boundValue : value <= boundValue
  }, [isUp, value, max, min])

  const onClickSideButton = useCallback(() => {
    if (direction === 'up') {
      localRef.current?.stepUp()
    } else {
      localRef.current?.stepDown()
    }
    localRef.current?.dispatchEvent(new Event('input', { bubbles: true, cancelable: false }))
    localRef.current?.focus()
  }, [localRef, direction])

  return controls ? (
    <Stack
      alignItems="center"
      className={numberInputStyle.sideContainer[size]}
      data-size={size}
      justifyContent="center"
    >
      <Button
        accessibleLabel={isUp ? `Increase ${label}` : `Decrease ${label}`}
        aria-controls={inputId}
        disabled={isDisabledOrReadOnly || isDisabled}
        onClick={onClickSideButton}
        sentiment="neutral"
        size={size === 'small' ? 'xsmall' : 'small'}
        variant="ghost"
        tabIndex={-1}
      >
        {isUp ? (
          <PlusIcon size={size === 'large' ? 'small' : 'small'} />
        ) : (
          <MinusIcon size={size === 'large' ? 'small' : 'small'} />
        )}
      </Button>
    </Stack>
  ) : null
}
