'use client'

import { parsePhoneNumber } from '@scaleway/phonenumber'
import { PhoneInput } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'
import { useController } from 'react-hook-form'
import { useErrors } from '../../providers'
import type { BaseFieldProps } from '../../types'

type PhoneInputValue = NonNullable<ComponentProps<typeof PhoneInput>['value']>

type PhoneFieldProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>> = BaseFieldProps<
  TFieldValues,
  TName
> &
  ComponentProps<typeof PhoneInput> & {
    /**
     * message show to the user when the number is not a correct phone number
     */
    parseNumberErrorMessage: string
  }

export const PhoneInputField = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  'aria-label': ariaLabel,
  accessibleLabel,
  className,
  control,
  defaultCountry,
  disabled,
  errorLabel,
  id,
  label,
  name,
  onBlur,
  onChange,
  onFocus,
  placeholder,
  required,
  'data-testid': dataTestId,
  parseNumberErrorMessage,
  onParsingError,
  shouldUnregister,
  ...props
}: PhoneFieldProps<TFieldValues, TName>) => {
  const { getError } = useErrors()
  const {
    field,
    fieldState: { error: fieldError },
  } = useController<TFieldValues>({
    control,
    name,
    rules: {
      validate: (phoneNumber: PhoneInputValue) => {
        try {
          return !!phoneNumber && !parsePhoneNumber(phoneNumber).valid ? parseNumberErrorMessage : undefined
        } catch (error: unknown) {
          if (error instanceof Error) {
            onParsingError?.({
              error,
              inputValue: phoneNumber,
            })
          }

          return phoneNumber
        }
      },
      required,
    },
    shouldUnregister,
  })

  const internalError = getError(
    {
      label: errorLabel ?? label ?? accessibleLabel ?? ariaLabel ?? name,
      value: field.value,
    },
    fieldError,
  )
  return (
    <PhoneInput
      {...props}
      accessibleLabel={accessibleLabel}
      aria-label={ariaLabel}
      className={className}
      data-testid={dataTestId}
      defaultCountry={defaultCountry}
      disabled={disabled}
      error={internalError}
      id={id}
      label={label}
      name={field.name}
      onBlur={event => {
        field.onBlur()
        onBlur?.(event)
      }}
      onChange={event => {
        field.onChange(event)
        onChange?.(event)
      }}
      onFocus={event => {
        onFocus?.(event)
      }}
      onParsingError={onParsingError}
      placeholder={placeholder}
      required={required}
      value={field.value}
    />
  )
}

PhoneInputField.displayName = 'PhoneInputField'
