'use client'

import { theme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Stack } from '../../../Layout/Stack'
import { VisuallyHidden } from '../../../Other/VisuallyHidden'
import { Tooltip } from '../../../Overlay/Tooltip'
import { Label } from '../../../Typography/Label'
import { Text } from '../../../Typography/Text'
import { NumberInput } from '../../NumberInput'
import { THUMB_SIZE } from '../constant'
import { getAccessibleName, getAnnouncedValue } from '../helpers'
import type { SingleSliderProps } from '../types'
import { Options } from './Options'
import { leftVar, sliderStyle, thumbColor, tooltipLeft } from '../styles.css'

export const SingleSlider = ({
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
  unit,
  options,
  onFocus,
  className,
  label,
  input,
  prefix,
  suffix,
  required,
  labelDescription,
  customValueDisplay,
  accessibleLabel,
  tooltipPosition,
  defaultScale = false,
  'aria-describedby': ariaDescribedBy,
}: SingleSliderProps) => {
  const localId = useId()
  const finalId = id ?? localId
  const baseName = getAccessibleName(label, accessibleLabel, name)
  const hiddenLabel = label ? undefined : baseName
  const safeValue = value ?? min
  const [selectedIndex, setSelectedIndex] = useState(safeValue)
  const refSlider = useRef<HTMLInputElement>(null)
  const [sliderWidth, setSliderWidth] = useState(0)
  const [inputValue, setInputValue] = useState<number | null>(safeValue)
  const [previousSelectedIndex, setPreviousSelectedIndex] = useState(selectedIndex)

  if (selectedIndex !== previousSelectedIndex) {
    setPreviousSelectedIndex(selectedIndex)
    setInputValue(selectedIndex)
  }

  useEffect(() => {
    setSliderWidth(Number(refSlider.current?.offsetWidth))
  }, [refSlider])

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

  const internalOnChange = useCallback(
    (newValue: number) => {
      if (!newValue) {
        setSelectedIndex(min)
        onChange?.(min)
      } else if (newValue < min) {
        setSelectedIndex(min)
        onChange?.(min)
      } else if (newValue > max) {
        setSelectedIndex(max)
        onChange?.(max)
      } else {
        setSelectedIndex(newValue)
        onChange?.(newValue)
      }
    },
    [max, min, onChange],
  )

  // Make sure that min <= value <= max
  useEffect(() => {
    if (value < min) {
      // oxlint-disable-next-line react/set-state-in-effect -- clamps the controlled value and notifies the parent, which requires an effect
      internalOnChange(min)
    } else if (value > max) {
      internalOnChange(max)
    } else {
      setSelectedIndex(() => value ?? min)
    }
  }, [value, max, min, internalOnChange])

  // Get slider size
  useEffect(() => {
    const setWidthResize = () => {
      setSliderWidth(Number(refSlider.current?.offsetWidth))
    }
    window.addEventListener('resize', setWidthResize)

    return () => {
      window.removeEventListener('resize', setWidthResize)
    }
  }, [])

  const leftPosition = useMemo(() => ((selectedIndex - min) * 100) / (max - min), [selectedIndex, max, min])

  const getBackgroundSize = useMemo(
    () => ({
      backgroundSize: `${leftPosition}% 100%`,
    }),
    [leftPosition],
  )

  const styledValue = (valueNumber: string | number | null) =>
    input && !options ? (
      <NumberInput
        aria-label={baseName ? `${baseName} value` : 'Value'}
        className={sliderStyle.numberInput}
        controls={false}
        data-testid={dataTestId ? `${dataTestId}-input` : 'slider-input'}
        disabled={disabled}
        max={max}
        min={min}
        onBlur={event => {
          internalOnChange(Number(event.target.value))
        }}
        onChange={setInputValue}
        size="small"
        step={step}
        unit={typeof suffix === 'string' ? suffix : unit}
        value={inputValue}
      />
    ) : (
      <Text
        as="span"
        className={sliderStyle.doubleText({
          isDouble: direction !== 'column',
          isPadded: direction === 'column',
        })}
        data-testid={dataTestId ? `${dataTestId}-value` : 'slider-value'}
        placement={direction === 'column' ? 'right' : 'center'}
        sentiment="neutral"
        variant="bodySmall"
      >
        {prefix}
        {valueNumber}
        {suffix ?? unit}
      </Text>
    )

  const tooltipText = useMemo(() => {
    if (tooltip === true) {
      return selectedIndex
    }
    if (tooltip) {
      return tooltip
    }

    return undefined
  }, [tooltip, selectedIndex])

  const placementTooltip =
    ((selectedIndex - min) / (max - min)) * (sliderWidth - THUMB_SIZE) + THUMB_SIZE / 2 - sliderWidth / 2

  const valueToShow = options?.[selectedIndex] ? options[selectedIndex].value : selectedIndex

  const hasCustomValue = customValueDisplay !== undefined

  const displayCorrectValue = input || !hasCustomValue ? styledValue(valueToShow) : customValueDisplay

  return (
    <Stack direction={direction} gap={1} justifyContent="left">
      {hiddenLabel ? (
        <VisuallyHidden as="label" htmlFor={finalId}>
          {hiddenLabel}
        </VisuallyHidden>
      ) : null}
      {label ? (
        <Stack alignItems="center" direction="row" justifyContent="space-between">
          <Label htmlFor={finalId} labelDescription={labelDescription} required={required}>
            {label}
          </Label>
          {direction === 'column' ? displayCorrectValue : null}
        </Stack>
      ) : null}

      <Stack direction="row" justifyContent="flex-end">
        {direction === 'column' && !label ? displayCorrectValue : null}
      </Stack>
      <Stack direction="column" gap={1} justifyContent="center" width="100%">
        <Tooltip
          className={sliderStyle.tooltip}
          placement={tooltipPosition}
          style={assignInlineVars({
            [tooltipLeft]: `${placementTooltip}px`,
          })}
          text={tooltipText}
        >
          <input
            aria-describedby={ariaDescribedBy}
            aria-disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-valuetext={getAnnouncedValue(options, defaultScale, selectedIndex, unit)}
            className={cn(
              className,
              sliderStyle.single({ direction, disabled, error: Boolean(error) }),
              sliderStyle.thumbStyle({ disabled, error: Boolean(error) }),
            )}
            data-testid={dataTestId}
            disabled={Boolean(disabled)}
            id={finalId}
            max={max}
            min={min}
            name={name}
            onBlur={onBlur}
            onChange={event => {
              internalOnChange(Number(event.target.value))
            }}
            onFocus={onFocus}
            ref={refSlider}
            step={step}
            style={{
              ...assignInlineVars({
                [leftVar]: `calc(${leftPosition}% - ${(THUMB_SIZE * leftPosition) / 100}px)`,
                [thumbColor]: theme.colors.other.monochrome.white.background,
              }),
              ...getBackgroundSize,
            }}
            tabIndex={0}
            type="range"
            value={selectedIndex}
          />
        </Tooltip>
        {options ? (
          <Options defaultScale={defaultScale} max={max} min={min} step={step} ticks={ticks} value={selectedIndex} />
        ) : null}
      </Stack>
      {direction === 'row' ? displayCorrectValue : null}
    </Stack>
  )
}
