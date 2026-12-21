'use client'

import { AlertCircleIcon } from '@ultraviolet/icons/AlertCircleIcon'
import { CheckCircleIcon } from '@ultraviolet/icons/CheckCircleIcon'
import { isNullOrUndefined } from '@ultraviolet/utils'
import { forwardRef, useId, useImperativeHandle, useMemo, useRef } from 'react'
import type { ForwardedRef } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import { Row } from '../../Layout/Row'
import { Stack } from '../../Layout/Stack'
import { VisuallyHidden } from '../../Other/VisuallyHidden'
import { Tooltip } from '../../Overlay/Tooltip'
import { Description } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { Controls } from './components/Controls'
import { Unit } from './components/Unit'
import type { NumberInputProps } from './types'
import { numberInputStyle } from './styles.css'

const getValueAsNumber = (input: HTMLInputElement) => {
  const isEmpty = input.value === '' && !input.validity.badInput
  return isEmpty ? null : input.valueAsNumber
}

/**
 * NumberInput component is used to increment / decrement a number value by clicking on + / - buttons or
 * by typing into input. If the value is out of the min / max range, the input will automatically be the min / max value on blur.
 */
export const NumberInput = forwardRef(
  (
    {
      'aria-describedby': ariaDescribedBy,
      'aria-label': ariaLabel,
      'data-testid': dataTestId,
      autoFocus,
      className,
      controls = true,
      disabled = false,
      error,
      helper,
      id,
      label,
      labelDescription,
      name,
      min = 0,
      max,
      onBlur,
      onChange,
      onFocus,
      placeholder = '',
      readOnly,
      required,
      size = 'large',
      step,
      style,
      success,
      tooltip,
      unit,
      value,
      accessibleLabel,
    }: NumberInputProps,
    ref: ForwardedRef<HTMLInputElement>,
  ) => {
    const localRef = useRef<HTMLInputElement>(null)
    const computedAccessibleName = accessibleLabel ?? ariaLabel ?? name

    /**
     * Expose a custom ref for react-hook-form which reads the `value` prop of the native input when using the `register` function.
     * We return a modified `value` to differentiate empty (null) from invalid (NaN), like we do in the `onChange` callback.
     */
    useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(ref, () => {
      if (!localRef.current) {
        return null
      }

      return new Proxy(localRef.current, {
        get(target, prop: keyof HTMLInputElement) {
          if (prop === 'value') {
            return getValueAsNumber(target)
          }

          const valueComputed = Reflect.get(target, prop)
          return typeof valueComputed === 'function' ? valueComputed.bind(target) : valueComputed
        },
        set(target, prop, newValue) {
          if (prop === 'value' && Number.isNaN(newValue)) {
            // do nothing otherwise the input is emptied when typing an invalid number like "1-"
            return true
          }
          return Reflect.set(target, prop, newValue)
        },
      })
    })
    const uniqueId = useId()
    const helperId = useId()
    const localId = id ?? uniqueId

    const computedState = useMemo(() => {
      if (disabled) {
        return 'disabled'
      }
      if (readOnly) {
        return 'readOnly'
      }
      if (error) {
        return 'error'
      }
      if (success) {
        return 'success'
      }

      return 'default'
    }, [error, success, disabled, readOnly])

    const isDisabledOrReadOnly = disabled || readOnly

    return (
      <Stack className={className} gap="0.5">
        {label || labelDescription ? (
          <Label htmlFor={localId} labelDescription={labelDescription} required={required} size={size}>
            {label}
          </Label>
        ) : null}
        {accessibleLabel ? (
          <VisuallyHidden as="label" htmlFor={localId}>
            {accessibleLabel}
          </VisuallyHidden>
        ) : null}
        <div>
          <Tooltip text={tooltip}>
            <div
              className={numberInputStyle.container({
                size,
                state: computedState,
              })}
              data-controls={controls}
              data-disabled={disabled}
              data-error={!!error}
              data-readonly={readOnly}
              data-size={size}
              data-success={!!success}
              data-unit={!!unit}
            >
              <Controls
                controls={controls}
                direction="down"
                inputId={localId}
                isDisabledOrReadOnly={isDisabledOrReadOnly}
                localRef={localRef}
                max={max}
                min={min}
                onChange={onChange}
                size={size}
                value={value}
                label={label ?? computedAccessibleName ?? ''}
              />
              <Row
                alignItems="center"
                className={numberInputStyle.inputContainer({ controls })}
                justifyContent="space-between"
                templateColumns={unit && (success || error) ? '1fr auto auto' : '1fr auto'}
                width="100%"
              >
                <input
                  aria-describedby={ariaDescribedBy || (hasHelperText(helper, error, success) ? helperId : undefined)}
                  aria-invalid={error ? true : undefined}
                  aria-label={ariaLabel}
                  // Force screen readers to say raw value instead of percentage - works only on controlled inputs
                  // oxlint-disable-next-line jsx-a11y/role-supports-aria-props
                  aria-valuetext={
                    isNullOrUndefined(value) || Number.isNaN(value) ? undefined : `${value}${unit ? ` ${unit}` : ''}`
                  }
                  autoFocus={autoFocus}
                  className={numberInputStyle.numberinput({
                    controls,
                    hasUnit: !!unit,
                    size,
                  })}
                  data-testid={dataTestId}
                  disabled={disabled}
                  id={localId}
                  max={max}
                  min={min}
                  name={name}
                  inputMode={Number.isInteger(step) ? 'numeric' : 'decimal'}
                  onBlur={event => {
                    const { valueAsNumber } = event.target
                    if (valueAsNumber && localRef.current) {
                      if (!isNullOrUndefined(max) && valueAsNumber > max) {
                        localRef.current.valueAsNumber = max
                      }
                      if (!isNullOrUndefined(min) && valueAsNumber < min) {
                        localRef.current.valueAsNumber = min
                      }
                      localRef.current.dispatchEvent(new Event('input', { bubbles: true, cancelable: false }))
                    }

                    onBlur?.(event)
                  }}
                  onChange={
                    onChange
                      ? event => {
                          onChange(getValueAsNumber(event.target))
                        }
                      : undefined
                  }
                  onFocus={onFocus}
                  placeholder={placeholder}
                  readOnly={readOnly}
                  ref={localRef}
                  required={required}
                  step={step}
                  style={style}
                  type="number"
                  value={value === null || Number.isNaN(value) ? '' : value}
                />
                <Unit controls={controls} disabled={disabled} readOnly={readOnly} size={size} unit={unit} />

                {error || success ? (
                  <Stack className={numberInputStyle.stateIcons} alignItems="center" justifyContent="center">
                    {error ? (
                      <AlertCircleIcon sentiment="danger" size="small" />
                    ) : (
                      <CheckCircleIcon sentiment="success" size="small" />
                    )}
                  </Stack>
                ) : null}
              </Row>
              <Controls
                controls={controls}
                direction="up"
                inputId={localId}
                isDisabledOrReadOnly={isDisabledOrReadOnly}
                localRef={localRef}
                max={max}
                min={min}
                onChange={onChange}
                size={size}
                value={value}
                label={label ?? computedAccessibleName ?? ''}
              />
            </div>
          </Tooltip>
        </div>
        <Description
          error={error}
          helper={helper}
          disabled={isDisabledOrReadOnly}
          success={success}
          id={ariaDescribedBy ?? helperId}
        />
      </Stack>
    )
  },
)

NumberInput.displayName = 'NumberInput'
