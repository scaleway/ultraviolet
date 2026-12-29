'use client'

import { getPhoneCountryFlag, getPhoneExample, parsePhoneNumber } from '@scaleway/phonenumber'
import { AlertCircleIcon } from '@ultraviolet/icons/AlertCircleIcon'
import { CheckCircleOutlineIcon } from '@ultraviolet/icons/CheckCircleOutlineIcon'
import { cn } from '@ultraviolet/utils'
import { forwardRef, useCallback, useId, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { ChangeEvent, ComponentType, ForwardedRef, InputHTMLAttributes, Ref } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { VisuallyHidden } from '../../Other/VisuallyHidden'
import { Tooltip } from '../../Overlay/Tooltip'
import { Description } from '../../Typography/Description'
import type { DescriptionProps } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { getCountryName } from './constants'
import { phoneInputStyle } from './styles.css'

type PhoneInputLabelProps = {
  disabled?: boolean
  error?: string
  ref?: Ref<HTMLInputElement>
}

type InputProps = Partial<
  Pick<
    InputHTMLAttributes<HTMLInputElement>,
    | 'aria-labelledby'
    | 'aria-live'
    | 'aria-describedby'
    | 'autoComplete'
    | 'disabled'
    | 'id'
    | 'name'
    | 'onBlur'
    | 'onFocus'
    | 'placeholder'
    | 'readOnly'
  >
> &
  Partial<DescriptionProps>

type PhoneInputProps = CommonProps &
  PhoneInputLabelProps & {
    value?: string
    label?: string
    accessibleLabel?: string
    required?: boolean
    /**
     * @deprecated use `tooltipDescription` instead
     */
    tooltip?: string
    /**
     * @deprecated use `accessibleLabel` instead
     */
    'aria-label'?: string
    tooltipDescription?: string
    defaultCountry?: string
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void
    error?: string
    onParsingError?: ({ error, inputValue }: { error: Error; inputValue: string }) => void
    disableAutoFormat?: boolean
    onValueChange?: (value: {
      inputValue: string
      formatted: string
      country: string | null
      valid: boolean
      e164: string | null
      international: string | null
    }) => void
  } & InputProps

type PhoneInputType = ComponentType<PhoneInputProps>

export const PhoneInput: PhoneInputType = forwardRef(
  (
    {
      'data-testid': dataTestId,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-label': ariaLabel,
      autoComplete,
      accessibleLabel,
      className,
      defaultCountry = 'FR',
      disableAutoFormat = false,
      disabled = false,
      error: customError,
      id,
      label,
      success,
      error,
      helper,
      tooltip,
      tooltipDescription,
      name,
      size = 'large',
      onBlur,
      onChange,
      onFocus,
      onParsingError,
      onValueChange,
      placeholder,
      readOnly,
      required,
      style,
      value,
    },
    ref: ForwardedRef<HTMLInputElement>,
  ) => {
    const localRef = useRef<HTMLInputElement>(null)

    useImperativeHandle(ref, () => localRef.current!)
    const [countryFlag, setCountryFlag] = useState(defaultCountry)

    const formatPhoneNumber = useCallback(
      ({ inputValue }: { inputValue: string }) => {
        if (disableAutoFormat) {
          return inputValue
        }

        try {
          const { regionCode = defaultCountry } = parsePhoneNumber(inputValue)
          const { valid, number } = parsePhoneNumber(inputValue, { regionCode })

          const isValid = inputValue.length > 4 && valid

          const formattedNumber = isValid ? number.international : inputValue

          const result = {
            inputValue,
            formatted: isValid ? number.international : inputValue,
            country: regionCode,
            valid: isValid,
            e164: isValid ? number.e164 : null,
            international: formattedNumber,
          }
          setCountryFlag(regionCode)
          onValueChange?.(result)

          return formattedNumber
        } catch (parseError: unknown) {
          if (parseError instanceof Error) {
            onParsingError?.({
              error: parseError,
              inputValue,
            })
          }

          return inputValue
        }
      },
      [onParsingError, disableAutoFormat, onValueChange, defaultCountry],
    )

    const handleOnChangeCallback = useCallback(
      (inputValue: string) => {
        if (!localRef.current) {
          return
        }

        const formatted = formatPhoneNumber({
          inputValue,
        })

        localRef.current.value = formatted
      },
      [formatPhoneNumber],
    )

    useLayoutEffect(() => {
      if (value !== undefined) {
        handleOnChangeCallback(value)
      }
    }, [value, handleOnChangeCallback])

    const uniqueId = useId()
    const helperId = useId()
    const localId = id || `phone-${uniqueId}`
    const accessibleLabelComputed = accessibleLabel ?? ariaLabel
    const tooltipText = tooltipDescription ?? tooltip

    return (
      <Stack className={className} gap={0.5} style={style}>
        {label ? (
          <Label htmlFor={localId} required={required} size={size}>
            {label}
          </Label>
        ) : null}
        {!label && accessibleLabelComputed ? (
          <VisuallyHidden as="label" htmlFor={localId}>
            {accessibleLabelComputed}
          </VisuallyHidden>
        ) : null}
        <Tooltip text={tooltipText} relation="description">
          <div
            className={cn(className, phoneInputStyle.inputWrapper, phoneInputStyle.inputWrapperSizes[size])}
            data-disabled={disabled}
            data-readonly={readOnly}
            data-success={success}
            data-error={!!customError}
          >
            <Stack alignItems="center" className={phoneInputStyle.flag} data-disabled={disabled}>
              <span aria-hidden="true">{getPhoneCountryFlag(countryFlag)}</span>
              <VisuallyHidden>{getCountryName(countryFlag)}</VisuallyHidden>
            </Stack>
            <input
              aria-invalid={!!error}
              aria-describedby={ariaDescribedBy || (hasHelperText(helper, error, success) ? helperId : undefined)}
              aria-labelledby={ariaLabelledBy}
              autoComplete={autoComplete}
              className={phoneInputStyle.input}
              data-testid={dataTestId}
              data-size={size}
              disabled={disabled}
              required={required}
              readOnly={readOnly}
              id={localId}
              maxLength={20}
              name={name}
              onBlur={onBlur}
              onChange={event => {
                if (localRef.current) {
                  handleOnChangeCallback(localRef.current.value)
                }
                onChange?.(event)
              }}
              onFocus={onFocus}
              placeholder={placeholder ?? getPhoneExample(countryFlag, 'mobile').number?.international}
              ref={localRef}
              type="tel"
              value={localRef.current?.value}
            />
            {success ? <CheckCircleOutlineIcon disabled={disabled} sentiment="success" size="small" /> : null}
            {error ? <AlertCircleIcon disabled={disabled} sentiment="danger" size="small" /> : null}
          </div>
        </Tooltip>
        <Description
          helper={helper}
          error={error}
          success={success}
          disabled={disabled}
          id={ariaDescribedBy ?? helperId}
        />
      </Stack>
    )
  },
)

PhoneInput.displayName = 'PhoneInput'
