'use client'

import { KeyValueInput } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import type { FieldArrayPath, FieldArrayPathValue, FieldError, FieldPath, FieldValues } from 'react-hook-form'
import { useFieldArray, useFormContext, useFormState } from 'react-hook-form'
import { useErrors } from '../../providers'
import type { BaseFieldProps, DistributiveOmit } from '../../types'
import { validateRegex } from '../../utils/validateRegex'
import { useFieldErrors } from './useFieldErrors'

type KeyValueType = NonNullable<ComponentProps<typeof KeyValueInput>['keyvalues']>

type FieldArrayItem<
  TFieldValues extends FieldValues,
  TFieldArrayName extends FieldArrayPath<TFieldValues>,
> = NonNullable<FieldArrayPathValue<TFieldValues, TFieldArrayName>>[number]

type KeyValueFieldProps<
  TFieldValues extends FieldValues,
  TFieldArrayName extends FieldArrayPath<TFieldValues>,
  TFieldName extends FieldPath<TFieldValues>,
> = {
  name: TFieldArrayName
} & DistributiveOmit<ComponentProps<typeof KeyValueInput>, 'value' | 'onChange'> &
  DistributiveOmit<BaseFieldProps<TFieldValues, TFieldName>, 'onBlur'>

/**
 * A React component that allows users to manage key-value pairs
 */
export const KeyValueInputField = <
  TFieldValues extends FieldValues = FieldValues,
  TFieldArrayName extends FieldArrayPath<TFieldValues> = FieldArrayPath<TFieldValues>,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  onChange,
  onBlur,
  inputValue,
  inputKey,
  errorLabel,
  required,
  label,
  ...props
}: KeyValueFieldProps<TFieldValues, TFieldArrayName, TFieldName>) => {
  const regexKey = inputKey.inputType !== 'select' ? inputKey.regex : undefined
  const regexValue = inputValue.inputType !== 'select' ? inputValue.regex : undefined

  const { getValues } = useFormContext()
  const { fields, append, remove, update } = useFieldArray<TFieldValues, TFieldArrayName>({
    control,
    name,
    rules: {
      validate: {
        pattern: value => {
          const keyValueArray: KeyValueType = (value as KeyValueType | null) ?? []

          return keyValueArray?.every(item => {
            // -- key ---
            const keyValidRegex = regexKey ? validateRegex(item?.key, regexKey) : true
            const keyValidRequired = required || inputKey.required ? Boolean(item.key) : true
            const keyValid = keyValidRegex && keyValidRequired

            // -- value --
            const valueValidRegex = regexValue ? validateRegex(item?.value, regexValue) : true
            const valueValidRequired = required || inputValue.required ? Boolean(item.value) : true
            const valueValid = valueValidRegex && valueValidRequired

            const patternValid = keyValid && valueValid

            return patternValid
          })
        },
      },
      required,
    },
  })

  const { getError } = useErrors()

  const { errors: formErrors } = useFormState({ control, name })

  // cannot work for requiredError as the field is not registered
  const globalError = getError(
    {
      label: errorLabel ?? label ?? name,
      regex: [...(regexKey ?? []), ...(regexValue ?? [])],
    },
    (formErrors?.[name] as { root?: FieldError } | undefined)?.root,
  )

  const handleFieldChange = (keyValues: KeyValueType, index?: number, operationType?: string) => {
    if (operationType === 'add') {
      append({ key: '', value: '' } as FieldArrayItem<TFieldValues, TFieldArrayName>)
    } else if (operationType === 'remove') {
      remove(index)
    } else if (operationType === 'change' && index !== undefined) {
      update(index, keyValues?.[index] as FieldArrayItem<TFieldValues, TFieldArrayName>)
    }
    onChange?.(getValues(name))
  }

  const currentValues = (getValues(name) ?? []) as KeyValueType

  const { fieldErrors } = useFieldErrors({
    fields,
    currentValues,
    inputKey,
    inputValue,
    regexKey,
    regexValue,
    required,
  })

  const keyValues = fields.map((_, index) => ({
    key: currentValues[index]?.key ?? '',
    value: currentValues[index]?.value ?? '',
  }))

  return (
    <KeyValueInput
      {...props}
      name={name}
      keyvalues={keyValues}
      onChange={handleFieldChange}
      onBlur={onBlur}
      inputValue={inputValue}
      inputKey={inputKey}
      error={globalError}
      fieldErrors={fieldErrors}
      required={required}
    />
  )
}

KeyValueInputField.displayName = 'KeyValueInputField'
