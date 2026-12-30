'use client'

import { cn } from '@ultraviolet/utils'
import type { ComponentProps } from 'react'
import { useId, useMemo } from 'react'
import type { SelectInput } from '../../components/Data Entry/SelectInput'
import { Description } from '../../components/Typography/Description'
import { Label } from '../../components/Typography/Label'
import { Arrow } from './components/ArrowIcon'
import { IconWithContent } from './components/IconWithContent'
import { RevealOnHover } from './components/RevealOnHover'
import { Selector } from './components/Selector'
import type { OptionSelectorProps, SelectorOption } from './types'
import { optionSelectorStyle } from './styles.css'

const makeSelectInputOptions = (options: SelectorOption[]): ComponentProps<typeof SelectInput>['options'] =>
  options.map(option => {
    const optionLabel = option.hoverContent ? (
      <RevealOnHover
        content={<IconWithContent content={option.content} icon={option.icon} />}
        hoverContent={<IconWithContent content={option.hoverContent} icon={option.icon} />}
        key={option.value}
      />
    ) : (
      <IconWithContent content={option.content} icon={option.icon} key={option.value} />
    )

    return {
      disabled: option.disabled,
      label: optionLabel,
      optionalInfo: option.optionalInfo,
      searchText: option.value,
      tooltip: option.tooltip,
      value: option.value,
    }
  })

/**
 * A compound selection component that displays two sequential select inputs
 * where the first selection contextualizes and filters the options available in the second.
 */
export const OptionSelector = ({
  className,
  id,
  style,
  'data-testid': dataTestId,
  firstSelector,
  secondSelector,
  size = 'large',
  disabled,
  readOnly,
  'aria-label': ariaLabel,
  error,
  required,
  onChange,
  name,
  value,
  hideWhenEmpty,
  direction = 'horizontal',
}: OptionSelectorProps) => {
  const firstSelectorHelperId = useId()
  const secondSelectorHelperId = useId()

  const firstSelectorLabelId = useId()
  const secondSelectorLabelId = useId()

  const firstValue = useMemo(() => {
    if (value?.first) {
      return value.first
    }

    if (firstSelector.options.length === 1) {
      onChange?.({
        first: firstSelector.options[0].value,
        second: value?.second,
        changingValue: 'first',
      })

      return firstSelector.options[0].value
    }

    return undefined
  }, [value, onChange, firstSelector])

  const secondValue = useMemo(() => {
    if (value?.second) {
      return value.second
    }

    if (secondSelector?.options.length === 1) {
      onChange?.({
        first: value?.first,
        second: secondSelector.options[0].value,
        changingValue: 'second',
      })

      return secondSelector.options[0].value
    }

    return undefined
  }, [secondSelector, value, onChange])

  const firstSelectorOptions = makeSelectInputOptions(firstSelector.options)
  const secondSelectorOptions = secondSelector?.options ? makeSelectInputOptions(secondSelector.options) : undefined

  const onChangeFirstSelector = (val: string) => {
    onChange?.({ first: val, second: value?.second, changingValue: 'first' })
  }
  const onChangeSecondSelector = (val: string) => {
    onChange?.({ first: value?.first, second: val, changingValue: 'second' })
  }

  const isReadOnly = (selector: OptionSelectorProps['firstSelector']) =>
    selector.options.length === 1 || selector.readOnly || readOnly

  const isHorizontal = direction === 'horizontal'
  const firstSelectorStringError = typeof firstSelector.error === 'string'
  const secondSelectorStringError = typeof secondSelector?.error === 'string'

  const displayFirstDescription = firstSelectorStringError || firstSelector.helper || error
  const displaySecondDescription = secondSelectorStringError || secondSelector?.helper || error

  return (
    <fieldset
      aria-label={ariaLabel}
      className={cn(className, optionSelectorStyle.wrapper({ direction }))}
      data-testid={dataTestId}
      id={id}
      name={name}
      style={style}
    >
      {isHorizontal ? (
        <Label className={optionSelectorStyle.firstLabel} required={required} size={size} id={firstSelectorLabelId}>
          {firstSelector.label}
        </Label>
      ) : null}
      {secondSelector && (!hideWhenEmpty || firstValue) && secondSelectorOptions && isHorizontal ? (
        <Label className={optionSelectorStyle.secondLabel} required={required} id={secondSelectorLabelId}>
          {secondSelector.label}
        </Label>
      ) : null}
      <Selector
        direction={direction}
        disabled={disabled}
        error={error}
        firstSelector={firstSelector}
        aria-labelledby={firstSelectorLabelId}
        isFirst
        isHorizontal={isHorizontal}
        onChange={onChangeFirstSelector}
        options={firstSelectorOptions}
        readOnly={isReadOnly(firstSelector)}
        required={required}
        size={size}
        value={firstValue}
        helperId={displayFirstDescription && !error ? firstSelectorHelperId : undefined}
      />
      {secondSelector && secondSelectorOptions && !(hideWhenEmpty && !firstValue) ? (
        <>
          <Arrow direction={direction} size={size} />
          <Selector
            direction={direction}
            // The second selector is disabled when the first selector has no selected value or is in an error state
            disabled={disabled || !firstValue || !!firstSelector.error}
            error={error}
            firstSelector={secondSelector}
            aria-labelledby={secondSelectorLabelId}
            isHorizontal={isHorizontal}
            onChange={onChangeSecondSelector}
            options={secondSelectorOptions}
            readOnly={isReadOnly(secondSelector)}
            required={required}
            size={size}
            value={secondValue}
            helperId={displaySecondDescription && !error ? secondSelectorHelperId : undefined}
          />
        </>
      ) : null}
      {/** Do not use error and helper directly from SelectInput to avoid misalignment issues when direction="horizontal" */}
      {isHorizontal && displayFirstDescription ? (
        <Description
          error={firstSelector.error}
          helper={firstSelector.helper}
          id={firstSelectorHelperId}
          disabled={firstSelector.disabled || disabled}
          className={optionSelectorStyle.errorFirstSelector}
        />
      ) : null}
      {secondSelector && isHorizontal && displaySecondDescription ? (
        <Description
          error={secondSelector.error}
          helper={secondSelector.helper}
          id={secondSelectorHelperId}
          disabled={secondSelector.disabled || disabled}
          className={optionSelectorStyle.errorSecondSelector}
        />
      ) : null}
    </fieldset>
  )
}

OptionSelector.displayName = 'OptionSelector'
