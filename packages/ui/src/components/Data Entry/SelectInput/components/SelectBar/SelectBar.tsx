'use client'

import { AlertCircleIcon } from '@ultraviolet/icons/AlertCircleIcon'
import { ArrowDownIcon } from '@ultraviolet/icons/ArrowDownIcon'
import { CheckCircleIcon } from '@ultraviolet/icons/CheckCircleIcon'
import { CloseIcon } from '@ultraviolet/icons/CloseIcon'
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { hasHelperText } from '../../../../../helpers/hasHelperText'
import { Button } from '../../../../Action/Button'
import { Stack } from '../../../../Layout/Stack'
import { VisuallyHidden } from '../../../../Other/VisuallyHidden'
import { Tooltip } from '../../../../Overlay/Tooltip'
import { Text } from '../../../../Typography/Text'
import { OPTION_SELECTOR, SIZES_TAG } from '../../constants'
import { findOptionInOptions } from '../../findOptionInOptions'
import { useSelectInput } from '../../SelectInputProvider'
import type { OptionType } from '../../types'
import { computeOverflowVars, getTagsWidth } from '../helpers'
import { DisplayValues } from './Values'
import { selectInputStyle } from '../../styles.css'

type SelectBarProps = {
  size: 'small' | 'medium' | 'large'
  clearable: boolean
  disabled: boolean
  readOnly: boolean
  placeholder: string
  success?: string
  error?: string | boolean
  autoFocus?: boolean
  innerRef: RefObject<HTMLDivElement | null>
  id?: string
  'data-testid': string
  tooltip?: string
  helperId: string
  'aria-describedby'?: string
  'aria-labelledby'?: string
  helper?: ReactNode
  listboxId: string
  required?: boolean
}

const SelectBar = ({
  size,
  clearable,
  disabled,
  readOnly,
  placeholder,
  success,
  error,
  autoFocus,
  tooltip,
  innerRef,
  id,
  'data-testid': dataTestId,
  listboxId,
  helperId,
  helper,
  'aria-describedby': ariaDescribedBy,
  'aria-labelledby': ariaLabelledby,
  required,
}: SelectBarProps) => {
  const { isDropdownVisible, onChange, setIsDropdownVisible, options, selectedData, setSelectedData, multiselect } =
    useSelectInput()
  const openable = !(readOnly || disabled)
  const [displayShadowCopy, setDisplayShadowCopy] = useState(false)
  const refTag = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const refPlusTag = useRef<HTMLDivElement>(null)
  const [overflowAmount, setOverflowAmount] = useState(0)
  const [overflow, setOverflow] = useState(false)
  const [lastElementMaxWidth, setLastElementMaxWidth] = useState(0)
  const [nonOverflowedValues, setNonOverflowedValues] = useState<OptionType[]>(() => {
    if (selectedData.selectedValues[0]) {
      const firstSelectOption = findOptionInOptions(options, selectedData.selectedValues[0])

      return firstSelectOption ? [firstSelectOption] : []
    }

    return []
  })

  const potentiallyNonOverflowedValues = useMemo(
    () =>
      selectedData.selectedValues
        .map(selectedValue => findOptionInOptions(options, selectedValue))
        .filter((option): option is OptionType => !!option),
    [options, selectedData.selectedValues],
  )

  const state = useMemo(() => {
    if (error) {
      return 'danger'
    }
    if (success) {
      return 'success'
    }

    return 'neutral'
  }, [error, success])

  // First we display shadow copy of tags to render it
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- triggers the measurement pass that renders the shadow copy of the tags
    setDisplayShadowCopy(true)
  }, [selectedData.selectedValues.length])

  const getWidth = useCallback(() => {
    if (refTag.current) {
      return refTag.current.offsetWidth
    }

    return innerRef.current?.offsetWidth ?? 0 - (arrowRef.current?.offsetWidth ?? 0) - SIZES_TAG.paddings
  }, [innerRef.current?.offsetWidth])

  // We then want to measure the tags length before displaying them
  // so we can determine if there is an overflow or not
  // We use useLayoutEffect to ensure the measurement is done before the browser paints
  useLayoutEffect(() => {
    if (selectedData.selectedValues.length === 0) {
      // oxlint-disable-next-line react/set-state-in-effect -- resets measurement state, synchronized with the rendered DOM in the layout effect
      setOverflowAmount(0)
      setNonOverflowedValues([])
    }

    if (measureRef.current && selectedData.selectedValues.length > 0) {
      const innerWidth = getWidth()
      const tagsWidth = getTagsWidth([...measureRef.current.children], innerWidth, potentiallyNonOverflowedValues)

      const additionnalElementsWidth = SIZES_TAG.paddings + (refPlusTag.current?.offsetWidth ?? 0)

      const overflowPx =
        tagsWidth.accumulatedWidth + (tagsWidth.measuredHiddenTags ? additionnalElementsWidth : 0) - innerWidth

      const hasOverflow = overflowPx > 0
      const hasHiddenTags = tagsWidth.measuredHiddenTags > 0
      const lastVisibleElementMaxSize = tagsWidth.lastVisibleElementWidth - overflowPx

      const overflowVars = computeOverflowVars(
        tagsWidth,
        hasOverflow,
        lastVisibleElementMaxSize,
        hasHiddenTags,
        potentiallyNonOverflowedValues,
        additionnalElementsWidth,
      )
      setOverflowAmount(overflowVars.overflowAmount)
      setNonOverflowedValues(overflowVars.nonOverflowedValues)
      setLastElementMaxWidth(overflowVars.lastElementMaxWidth)
      setOverflow(overflowVars.hasOverflow)
    }
    setDisplayShadowCopy(false)
  }, [displayShadowCopy, potentiallyNonOverflowedValues, selectedData.selectedValues.length, getWidth])

  useEffect(() => {
    setSelectedData({ type: 'update' })
  }, [setSelectedData, options])

  const shouldDisplayValues = useMemo(() => {
    if (multiselect) {
      return (
        potentiallyNonOverflowedValues.length > 0 ||
        selectedData.selectedValues.some(selectedValue => findOptionInOptions(options, selectedValue) !== undefined)
      )
    }

    return (
      selectedData.selectedValues[0] !== undefined &&
      findOptionInOptions(options, selectedData.selectedValues[0]) !== undefined
    )
  }, [multiselect, options, potentiallyNonOverflowedValues.length, selectedData.selectedValues])

  const textVariant = useMemo(() => (size === 'large' ? 'body' : 'bodySmall'), [size])

  return (
    <Tooltip text={tooltip} containerFullWidth>
      <div
        aria-describedby={ariaDescribedBy || (hasHelperText(helper, error, success) ? helperId : undefined)}
        aria-haspopup="listbox"
        aria-labelledby={ariaLabelledby}
        aria-controls={listboxId}
        aria-expanded={isDropdownVisible}
        aria-invalid={!!error}
        aria-required={required}
        aria-disabled={disabled}
        aria-readonly={readOnly}
        autoFocus={autoFocus}
        className={selectInputStyle.selectBar({
          disabled,
          readOnly,
          size,
          state,
        })}
        data-testid={dataTestId}
        id={id}
        onClick={event => {
          if (!openable) {
            event.stopPropagation()
          }
        }}
        onKeyDown={event => {
          const { key } = event
          if (key === 'ArrowDown' && openable) {
            event.preventDefault()
            if (isDropdownVisible) {
              document.querySelector(`[id="${listboxId}"]`)?.querySelector<HTMLElement>(OPTION_SELECTOR)?.focus()
            } else {
              setIsDropdownVisible(true)
            }
            return
          }
          if (!openable && (key === 'Enter' || key === ' ')) {
            event.stopPropagation()
            if (key === ' ') {
              event.preventDefault()
            }
          }
        }}
        ref={innerRef}

        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role - can't style a input type="select"
        role="combobox"
        tabIndex={0}
      >
        {shouldDisplayValues ? (
          <DisplayValues
            disabled={disabled}
            displayShadowCopy={displayShadowCopy}
            lastElementMaxWidth={lastElementMaxWidth}
            measureRef={measureRef}
            nonOverflowedValues={nonOverflowedValues}
            overflow={overflow}
            overflowAmount={overflowAmount}
            overflowed={!!overflowAmount}
            potentiallyNonOverflowedValues={potentiallyNonOverflowedValues}
            readOnly={readOnly}
            refPlusTag={refPlusTag}
            refTag={refTag}
            textVariant={textVariant}
          />
        ) : (
          <Text
            as="span"
            className={selectInputStyle.placeholder}
            disabled={disabled}
            prominence="weak"
            sentiment="neutral"
            variant={textVariant}
            whiteSpace="nowrap"
          >
            {placeholder}
          </Text>
        )}
        <Stack
          alignItems="center"
          className={selectInputStyle.selectbarState[size === 'medium' ? 'small' : size]}
          direction="row"
          gap={1}
          ref={arrowRef}
        >
          {error ? <AlertCircleIcon sentiment="danger" /> : null}
          {success && !error ? <CheckCircleIcon sentiment="success" /> : null}
          {clearable && selectedData.selectedValues.length > 0 ? (
            <Button
              accessibleLabel="clear value"
              data-testid="clear-all"
              disabled={disabled || !selectedData.selectedValues[0] || readOnly}
              onClick={event => {
                event.stopPropagation()
                setSelectedData({ type: 'clearAll' })
                if (multiselect) {
                  onChange?.([])
                } else {
                  onChange?.('')
                }
              }}
              sentiment="neutral"
              size={size === 'large' ? 'small' : 'xsmall'}
              variant="ghost"
            >
              <CloseIcon />
            </Button>
          ) : null}
          <ArrowDownIcon disabled={disabled || readOnly} sentiment="neutral" size="small" />
        </Stack>
      </div>
      {multiselect ? (
        <VisuallyHidden as="output" aria-atomic="true" aria-live="polite" aria-label="Selected options">
          {selectedData.selectedValues.length > 0
            ? selectedData.selectedValues.map((value, index) => {
                const option = findOptionInOptions(options, value)
                return (
                  <Fragment key={value}>
                    {index > 0 ? ', ' : ''}
                    {option?.label}
                  </Fragment>
                )
              })
            : 'No options selected'}
        </VisuallyHidden>
      ) : null}
    </Tooltip>
  )
}

export { SelectBar }
