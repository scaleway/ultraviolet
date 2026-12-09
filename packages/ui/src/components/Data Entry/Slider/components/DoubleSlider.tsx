'use client'

import { theme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import { Stack } from '../../../Layout/Stack'
import { VisuallyHidden } from '../../../Other/VisuallyHidden'
import { Tooltip } from '../../../Overlay/Tooltip'
import { Label } from '../../../Typography/Label'
import { Text } from '../../../Typography/Text'
import { NumberInput } from '../../NumberInput'
import { THUMB_SIZE } from '../constant'
import { getAccessibleName, getAnnouncedValue } from '../helpers'
import type { DoubleSliderProps } from '../types'
import { Options } from './Options'
import { leftVar, sliderStyle, thumbColor, tooltipLeft } from '../styles.css'

const getClampedRange = (value: number[] | undefined, min: number, max: number) => {
  const source = value && Array.isArray(value) && value.length === 2 ? value : [min, max]

  return [Math.max(min, source[0]), Math.min(max, source[1])]
}

export const DoubleSlider = ({
  name,
  tooltip,
  direction,
  disabled,
  error,
  'data-testid': dataTestId,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  id,
  onBlur,
  onFocus,
  options,
  unit,
  label,
  className,
  input,
  prefix,
  suffix,
  required,
  tooltipPosition,
  accessibleLabel,
  labelDescription,
  defaultScale = false,
  customValueDisplay,
  'aria-describedby': ariaDescribedBy,
}: DoubleSliderProps) => {
  const localId = useId()
  const finalId = id ?? localId
  const refSlider = useRef<HTMLInputElement>(null)

  const [selectedIndexes, setSelectedIndexes] = useState(() => getClampedRange(value, min, max))
  const [sliderWidth, setWidth] = useState(0)
  const [inputValue, setInputValue] = useState<(number | null)[]>(selectedIndexes)
  const [previousSync, setPreviousSync] = useState({ indexes: selectedIndexes, max, min, value })

  if (
    previousSync.indexes !== selectedIndexes ||
    previousSync.max !== max ||
    previousSync.min !== min ||
    previousSync.value !== value
  ) {
    setPreviousSync({ indexes: selectedIndexes, max, min, value })
    if (previousSync.indexes !== selectedIndexes) {
      setInputValue(selectedIndexes)
    }
    if (previousSync.max !== max || previousSync.min !== min || previousSync.value !== value) {
      setSelectedIndexes(getClampedRange(value, min, max))
    }
  }

  const activeValue = (side: 'left' | 'right') => {
    // Find the index of the min value (if side="left") and max value (side="right")
    if (side === 'left') {
      if (selectedIndexes[0] === null) {
        return 0
      }
      if (selectedIndexes[1] !== null && selectedIndexes[1] < selectedIndexes[0]) {
        return 1
      }

      return 0
    }

    if (selectedIndexes[1] === null) {
      return 1
    }
    if (selectedIndexes[0] !== null && selectedIndexes[1] < selectedIndexes[0]) {
      return 0
    }

    return 1
  }

  const ticks = useMemo(() => {
    if (options && defaultScale) {
      return options
    }
    if (options) {
      return options.map((element, index) => ({
        label: element.label,
        value: index,
      }))
    }

    return []
  }, [options, defaultScale])

  const internalOnChangeRef = useCallback(
    (localValue: (number | null)[]) => {
      let leftSliderValue = localValue[0] ?? min
      let rightSliderValue = localValue[1] ?? max

      leftSliderValue = Math.max(min, Math.min(leftSliderValue, max))
      rightSliderValue = Math.max(min, Math.min(rightSliderValue, max))

      const newValues = [leftSliderValue, rightSliderValue]

      setSelectedIndexes(newValues)
      onChange?.([Math.min(...newValues), Math.max(...newValues)])
    },
    [max, min, onChange],
  )

  // Get slider size (for options)
  useEffect(() => {
    const setWidthResize = () => {
      setWidth(Number(refSlider.current?.offsetWidth))
    }

    setWidthResize()
    window.addEventListener('resize', setWidthResize)

    return () => {
      window.removeEventListener('resize', setWidthResize)
    }
  }, [])

  const handleMinChange = (newValue: number) => {
    internalOnChangeRef([newValue, selectedIndexes[1]])
  }

  const handleMaxChange = (newValue: number) => {
    internalOnChangeRef([selectedIndexes[0], newValue])
  }

  const handleChangeInput = (val: number | null, side?: 'left' | 'right') => {
    if (side === 'left') {
      setInputValue([val, selectedIndexes[1]])
    } else if (side === 'right') {
      setInputValue([selectedIndexes[0], val])
    }
  }

  const onBlurInput = (event: FocusEvent<HTMLInputElement>, side: 'left' | 'right') => {
    // Default to min/max when the input is left empty
    if (event.target.value) {
      const newValue = Number.parseFloat(event.target.value)
      if (side === 'left') {
        internalOnChangeRef([newValue, selectedIndexes[1]])
      } else {
        internalOnChangeRef([selectedIndexes[0], newValue])
      }
    } else if (side === 'left') {
      const index = activeValue('left')
      if (index === 0) {
        internalOnChangeRef([min, selectedIndexes[1]])
      } else {
        internalOnChangeRef([selectedIndexes[0], max])
      }
    } else if (side === 'right') {
      const index = activeValue('right')
      if (index === 0) {
        internalOnChangeRef([min, selectedIndexes[1]])
      } else {
        internalOnChangeRef([selectedIndexes[0], max])
      }
    }
  }

  const styledValue = (valueNumber: string | number | null, side: 'left' | 'right') => {
    const isRowDirection = direction !== 'column'
    const index = side === 'left' ? 0 : 1
    const sideName = side === 'left' ? 'minimum' : 'maximum'

    return input && !options ? (
      <NumberInput
        aria-label={getAccessibleName(label, accessibleLabel, name, sideName) ?? sideName}
        controls={false}
        data-testid={`slider-input-${side}`}
        disabled={disabled}
        max={max}
        min={min}
        onBlur={event => onBlurInput(event, side)}
        onChange={newVal => {
          handleChangeInput(newVal, side)
        }}
        size="small"
        step={step}
        unit={typeof suffix === 'string' ? suffix : unit}
        value={inputValue?.[index]}
      />
    ) : (
      <Text
        as="span"
        className={sliderStyle.doubleText({
          isDouble: true,
          isPadded: isRowDirection,
        })}
        data-testid={dataTestId ? `${dataTestId}-value-${side}` : `value-${side}`}
        placement={isRowDirection ? 'center' : 'right'}
        sentiment="neutral"
        variant="bodySmall"
      >
        {prefix}
        {valueNumber}
        {suffix ? suffix[index] : unit}
      </Text>
    )
  }
  // Position of the sliders to look like one range slider
  const minPos = ((Math.min(...selectedIndexes) - min) * 100) / (max - min)
  const maxPos = ((Math.max(...selectedIndexes) - min) * 100) / (max - min)

  const tooltipText = useMemo(() => {
    if (tooltip === true) {
      return [Math.min(...selectedIndexes), Math.max(...selectedIndexes)]
    }
    if (Array.isArray(tooltip)) {
      return tooltip
    }

    if (typeof tooltip === 'string') {
      return tooltip
    }

    return [null, null]
  }, [tooltip, selectedIndexes])

  const placementTooltip = [
    ((selectedIndexes[0] - min) / (max - min)) * (sliderWidth - THUMB_SIZE) + THUMB_SIZE / 2 - sliderWidth / 2,
    ((selectedIndexes[1] - min) / (max - min)) * (sliderWidth - THUMB_SIZE) + THUMB_SIZE / 2 - sliderWidth / 2,
  ]

  const [leftToShow, rightToShow] =
    options && !defaultScale ? [options[selectedIndexes[0]].value, options[selectedIndexes[1]].value] : selectedIndexes

  const leftSliderProgress = (((selectedIndexes[0] ?? 0) - min) * 100) / (max - min)
  const rightSliderProgress = (((selectedIndexes[1] ?? 0) - min) * 100) / (max - min)

  return (
    <Stack direction="column" gap={1} justifyContent="left">
      <VisuallyHidden as="output">
        {getAnnouncedValue(options, defaultScale, selectedIndexes[0], unit) ?? selectedIndexes[0]} to{' '}
        {getAnnouncedValue(options, defaultScale, selectedIndexes[1], unit) ?? selectedIndexes[1]}
      </VisuallyHidden>
      {label ? (
        <Stack direction="row" justifyContent="space-between">
          <Label htmlFor={`${finalId}-min`} labelDescription={labelDescription} required={required}>
            {label}
          </Label>
          {customValueDisplay}
        </Stack>
      ) : null}
      <Stack direction={direction} gap={1} width="100%">
        {direction === 'column' ? (
          <Stack direction="row" justifyContent="space-between">
            {styledValue(leftToShow, 'left')}
            {styledValue(rightToShow, 'right')}
          </Stack>
        ) : (
          styledValue(leftToShow, 'left')
        )}
        <Tooltip
          className={sliderStyle.tooltip}
          placement={tooltipPosition}
          style={assignInlineVars({
            [tooltipLeft]: `${(placementTooltip[0] + placementTooltip[1]) / 2}px`,
          })}
          text={typeof tooltipText === 'string' ? tooltipText : undefined}
        >
          {tooltipProps => (
            <div className={sliderStyle.doubleWrapper} {...tooltipProps}>
              <div className={sliderStyle.customRail}>
                <div
                  aria-disabled={!!disabled}
                  className={sliderStyle.innerRail({
                    disabled: !!disabled,
                    error: !!error,
                  })}
                  style={{ left: `${minPos}%`, right: `${100 - maxPos}%` }}
                />
              </div>

              <Tooltip
                className={sliderStyle.tooltip}
                placement={tooltipPosition}
                style={assignInlineVars({
                  [tooltipLeft]: `${placementTooltip[0]}px`,
                })}
                text={Array.isArray(tooltipText) ? tooltipText[0] : undefined}
              >
                <input
                  aria-describedby={ariaDescribedBy}
                  aria-invalid={error ? true : undefined}
                  aria-label={getAccessibleName(label, accessibleLabel, name, 'minimum')}
                  aria-valuetext={getAnnouncedValue(options, defaultScale, selectedIndexes[0], unit)}
                  className={cn(
                    className,
                    sliderStyle.double,
                    sliderStyle.thumbStyle({ disabled, error: Boolean(error) }),
                  )}
                  data-testid={`${dataTestId ?? 'handle'}-left`}
                  disabled={!!disabled}
                  id={`${finalId}-min`}
                  max={max}
                  min={min}
                  name={name}
                  onBlur={onBlur}
                  onChange={event => {
                    event.preventDefault()
                    handleMinChange(Number.parseFloat(event.target.value))
                  }}
                  onFocus={onFocus}
                  ref={refSlider}
                  step={step}
                  style={assignInlineVars({
                    [leftVar]: `calc(${leftSliderProgress}% - ${(THUMB_SIZE * leftSliderProgress) / 100}px)`,
                    [thumbColor]: theme.colors.other.monochrome.white.background,
                  })}
                  type="range"
                  value={selectedIndexes[0]}
                />
              </Tooltip>
              <Tooltip
                className={sliderStyle.tooltip}
                placement={tooltipPosition}
                style={assignInlineVars({
                  [tooltipLeft]: `${placementTooltip[1]}px`,
                })}
                text={Array.isArray(tooltipText) ? tooltipText[1] : undefined}
              >
                <input
                  aria-describedby={ariaDescribedBy}
                  aria-invalid={error ? true : undefined}
                  aria-label={getAccessibleName(label, accessibleLabel, name, 'maximum')}
                  aria-valuetext={getAnnouncedValue(options, defaultScale, selectedIndexes[1], unit)}
                  className={cn(
                    className,
                    sliderStyle.double,
                    sliderStyle.thumbStyle({ disabled, error: Boolean(error) }),
                  )}
                  data-testid={`${dataTestId ?? 'handle'}-right`}
                  disabled={!!disabled}
                  id={`${finalId}-max`}
                  max={max}
                  min={min}
                  name={name}
                  onBlur={onBlur}
                  onChange={event => {
                    event.preventDefault()
                    handleMaxChange(Number.parseFloat(event.target.value))
                  }}
                  onFocus={onFocus}
                  step={step}
                  style={assignInlineVars({
                    [leftVar]: `calc(${rightSliderProgress}% - ${(THUMB_SIZE * rightSliderProgress) / 100}px)`,
                    [thumbColor]: theme.colors.other.monochrome.white.background,
                  })}
                  type="range"
                  value={selectedIndexes[1]}
                />
              </Tooltip>
              {options ? (
                <Options
                  defaultScale={defaultScale}
                  max={max}
                  min={min}
                  step={step}
                  ticks={ticks}
                  value={selectedIndexes}
                />
              ) : null}
            </div>
          )}
        </Tooltip>
        {direction === 'row' ? styledValue(rightToShow, 'right') : null}
      </Stack>
    </Stack>
  )
}
