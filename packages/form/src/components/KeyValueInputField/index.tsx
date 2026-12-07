'use client'

import { KeyValueInput } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import type { FieldArrayPath, FieldArrayPathValue, FieldError, FieldPath, FieldValues } from 'react-hook-form'
import { useFieldArray, useFormContext, useFormState } from 'react-hook-form'
import { useErrors } from '../../providers'
import type { BaseFieldProps, DistributiveOmit } from '../../types'
import { validateRegex } from '../../utils/validateRegex'

type KeyValueType = NonNullable<ComponentProps<typeof KeyValueInput>['keyvalues']>
type FieldErrors = NonNullable<ComponentProps<typeof KeyValueInput>['fieldErrors']>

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

  const { errors, getError } = useErrors()

  const { errors: formErrors } = useFormState({ control, name })

  //  // canno't work for requiredError as the field is not register
  const globalError = getError(
    {
      label: errorLabel ?? label ?? name,
      regex: [...(regexKey ?? []), ...(regexValue ?? [])],
    },
    // field array validation errors live on the `root` key of the array error object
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

  /**
   * TLDR:
   * Because the key/value inputs are not registered fields,
   * React Hook Form can never produce errors for them — so KeyValueInputField re-runs validation by hand in render,
   *
   * As we can't forward the ref on each Components: Select, TextInput. We can't use useField to get value, error, etc.
   */
  const fieldErrors = fields.map((_, index) => {
    const currentValue = currentValues[index]

    const keyRegexError = regexKey && currentValue.key ? !validateRegex(currentValue.key, regexKey) : false
    const valueRegexError = regexValue && currentValue.value ? !validateRegex(currentValue.value, regexValue) : false
    const metaKeyField = { label: inputKey.label, required, regex: regexKey, value: currentValue.key }
    const metaValueField = { label: inputKey.label, required, regex: regexValue, value: currentValue.value }

    let error: FieldErrors[number] = {}

    /**
     * --- START KEY ERROR ---
     *  handle correctly keys errors
     */
    if (inputKey.required && !currentValue.key) {
      // we can't act on the dirtyField as we don't use a Field behind
      error = Object.assign(error, {
        key: errors.required(metaKeyField),
      })
    }

    if (keyRegexError) {
      error = Object.assign(error, {
        key: errors.pattern(metaKeyField),
      })
    }

    /**
     * --- START VALUE ERROR ---
     *  handle correctly values errors
     */
    if (inputValue.required && !currentValue.value) {
      // we can't act on the dirtyField as we don't use a Field behind
      error = Object.assign(error, {
        value: errors.required(metaValueField),
      })
    }

    if (valueRegexError) {
      error = Object.assign(error, {
        value: errors.pattern(metaValueField),
      })
    }
    // --- END VALUE ERROR ---

    return error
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
