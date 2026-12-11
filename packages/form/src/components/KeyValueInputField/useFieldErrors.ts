import type { KeyValueInput } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import { useErrors } from '../../providers'
import type { MetaField } from '../../types'
import { validateRegex } from '../../utils/validateRegex'

type KeyValueInputProps = ComponentProps<typeof KeyValueInput>
type KeyValueType = NonNullable<KeyValueInputProps['keyvalues']>
type KeyValueFieldErrors = { fieldErrors: NonNullable<KeyValueInputProps['fieldErrors']> }

export type UseFieldErrorsProps = {
  /**
   * Rows emitted by `useFieldArray`; only the row count is used so errors stay aligned with values.
   */
  fields: unknown[]
  currentValues: KeyValueType
  inputKey: NonNullable<KeyValueInputProps['inputKey']>
  inputValue: NonNullable<KeyValueInputProps['inputValue']>
  regexKey?: MetaField['regex']
  regexValue?: MetaField['regex']
  required?: boolean
}

/**
 * TLDR:
 * Because the key/value inputs are not registered fields,
 * React Hook Form can never produce errors for them — so this hook re-runs validation by hand in render.
 *
 * As we can't forward the ref on each Component: Select, TextInput, we can't use useField to get value, error, etc.
 */
export const useFieldErrors = ({
  fields,
  currentValues,
  inputKey,
  inputValue,
  regexKey,
  regexValue,
  required,
}: UseFieldErrorsProps): KeyValueFieldErrors => {
  const { errors } = useErrors()

  const fieldErrors = fields.map((_, index) => {
    const currentValue = currentValues[index]

    const keyRegexError = regexKey && currentValue.key ? !validateRegex(currentValue.key, regexKey) : false
    const valueRegexError = regexValue && currentValue.value ? !validateRegex(currentValue.value, regexValue) : false
    const metaKeyField = { label: inputKey.label, required, regex: regexKey, value: currentValue.key }
    const metaValueField = { label: inputKey.label, required, regex: regexValue, value: currentValue.value }

    let error: KeyValueFieldErrors['fieldErrors'][number] = {}

    if (inputKey.required && !currentValue.key) {
      error = Object.assign(error, {
        key: errors.required(metaKeyField),
      })
    }

    if (keyRegexError) {
      error = Object.assign(error, {
        key: errors.pattern(metaKeyField),
      })
    }

    if (inputValue.required && !currentValue.value) {
      error = Object.assign(error, {
        value: errors.required(metaValueField),
      })
    }

    if (valueRegexError) {
      error = Object.assign(error, {
        value: errors.pattern(metaValueField),
      })
    }

    return error
  })

  return { fieldErrors }
}
