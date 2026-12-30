'use client'

import { cn } from '@ultraviolet/utils'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, ChangeEventHandler, FocusEventHandler, ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { Tooltip } from '../../Overlay/Tooltip'
import { FOCUS_OVERLAY_SCALE_RATIO } from './constant'
import { FocusOverlay } from './FocusOverlay'
import { Option } from './Option'
import { SwitchButtonContext } from './SwitchButtonContext'
import type { RefOptionType } from './SwitchButtonContext'
import { switchButtonStyle } from './styles.css'

type SwitchButtonProps = CommonProps & {
  name?: string
  children: ReactNode
  onBlur?: FocusEventHandler<HTMLInputElement>
  onChange: ChangeEventHandler<HTMLInputElement>
  onFocus?: FocusEventHandler<HTMLInputElement>
  tooltip?: string
  value: string
  size?: 'small' | 'medium'
  sentiment?: 'primary' | 'neutral'
}

/**
 * SwitchButton is a component that allows the user to select between two options.
 */
export const SwitchButton = ({
  value,
  onChange,
  onFocus,
  onBlur,
  name,
  size = 'small',
  sentiment = 'primary',
  tooltip,
  className,
  id,
  children,
  'data-testid': dataTestId,
  style,
}: SwitchButtonProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  const [localValue, setLocalValue] = useState(value)
  const [previousValue, setPreviousValue] = useState(value)
  const [refOptions, setRefOptions] = useState<RefOptionType[]>([])
  const [position, setPosition] = useState(0)
  const [width, setWidth] = useState(0)
  const [mouseDownSide, setMouseDownSide] = useState<'left' | 'right' | null>(null)

  const getElement = useCallback(
    (referenceValue: string) =>
      refOptions.find(element => element.current && element.value === referenceValue)?.current,
    [refOptions],
  )

  const getPosition = (curentElement?: HTMLInputElement) => {
    if (!curentElement) {
      return 0
    }
    const currentPosition = curentElement.getBoundingClientRect().left
    const containerPosition = containerRef.current?.getBoundingClientRect().left ?? 0
    const containerBorderLeftWidth = containerRef.current?.clientLeft ?? 0

    return currentPosition - containerPosition - containerBorderLeftWidth
  }

  if (value !== previousValue) {
    setPreviousValue(value)
    setLocalValue(value)
  }

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- measures the selected option DOM element after render
    setWidth(getElement(value)?.offsetWidth ?? 0)
    setPosition(getPosition(getElement(value)))
  }, [refOptions, value, getElement])

  useEffect(() => {
    const element = getElement(localValue)
    if (!element || typeof ResizeObserver === 'undefined') {
      return undefined
    }

    const resizeObserver = new ResizeObserver(() => {
      if (
        element.offsetWidth &&
        (![width, width + FOCUS_OVERLAY_SCALE_RATIO, width - FOCUS_OVERLAY_SCALE_RATIO].includes(element.offsetWidth) ||
          getPosition(element) !== position)
      ) {
        setWidth(element.offsetWidth ?? 0)
        setPosition(getPosition(element))
      }
    })

    resizeObserver.observe(element)

    return () => {
      resizeObserver.disconnect()
    }
  }, [getElement, width, position, localValue, children])

  const handleOnChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event)
      setLocalValue(event.target.value)

      const currentElement = getElement(event.target.value)

      if (currentElement && containerRef.current) {
        const currentWidth = currentElement.offsetWidth ?? 0
        setWidth(currentWidth)
        setPosition(getPosition(currentElement))
      }
    },
    [getElement, onChange],
  )

  const valueContext = useMemo(
    () => ({
      handleOnChange,
      localValue,
      name,
      onBlur,
      onFocus,
      refOptions,
      sentiment,
      setRefOptions,
      size,
    }),
    [handleOnChange, localValue, name, onBlur, onFocus, refOptions, size, sentiment],
  )

  return (
    <SwitchButtonContext.Provider value={valueContext}>
      <Tooltip text={tooltip}>
        <Stack
          className={cn(className, switchButtonStyle.container[size])}
          data-testid={dataTestId}
          direction="row"
          id={id}
          tabIndex={tooltip ? 0 : undefined}
          onMouseDown={event => {
            const rect = event.currentTarget.getBoundingClientRect()
            const clickX = event.clientX - rect.left
            const clickInCurrentElement = clickX > position && clickX < position + width
            if (clickInCurrentElement) {
              setMouseDownSide(null)
            } else {
              setMouseDownSide(clickX < getPosition(getElement(localValue)) ? 'left' : 'right')
              setWidth(width + FOCUS_OVERLAY_SCALE_RATIO)
            }
          }}
          onMouseLeave={() => {
            setMouseDownSide(null)
            if (mouseDownSide) {
              setWidth(width - FOCUS_OVERLAY_SCALE_RATIO)
            }
          }}
          onMouseUp={() => {
            setMouseDownSide(null)
            if (mouseDownSide) {
              setWidth(width - FOCUS_OVERLAY_SCALE_RATIO)
            }
          }}
          ref={containerRef}
          style={style}
        >
          {width ? (
            <FocusOverlay cardWidth={width} mouseDownSide={mouseDownSide} position={position} sentiment={sentiment} />
          ) : null}
          {children}
        </Stack>
      </Tooltip>
    </SwitchButtonContext.Provider>
  )
}

SwitchButton.displayName = 'SwitchButton'
SwitchButton.Option = Option
