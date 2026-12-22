'use client'

import { TextInput } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'
import { useField } from '../../hooks/useField'
import type { BaseFieldProps, DistributiveOmit } from '../../types'

type TextInputFieldExtraProps = DistributiveOmit<
  ComponentProps<typeof TextInput>,
  'value' | 'error' | 'name' | 'onChange' | 'aria-label'
> & {
  regex?: (RegExp | RegExp[])[]
  /**
   * @deprecated use `accessibleLabel` instead.
   */
  'aria-label'?: string
}

export const TextInputField = <
  TFieldValues extends FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: DistributiveOmit<BaseFieldProps<TFieldValues, TFieldName>, 'aria-label'> & TextInputFieldExtraProps,
) => {
  const { fieldProps } = useField(props)

  return <TextInput {...props} {...fieldProps} />
}

TextInputField.displayName = 'TextInputField'
