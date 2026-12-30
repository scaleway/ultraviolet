import type { InputHTMLAttributes, ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import type { TEXTINPUT_SIZE_HEIGHT } from './constants'

export type TextInputProps = CommonProps & {
  clearable?: boolean
  error?: string | boolean
  helper?: ReactNode
  label?: string
  labelDescription?: ReactNode
  loading?: boolean
  minLength?: number
  maxLength?: number
  onRandomize?: () => void
  prefix?: ReactNode
  size?: keyof typeof TEXTINPUT_SIZE_HEIGHT
  success?: string | boolean
  suffix?: ReactNode
  tooltip?: string
  type?: 'text' | 'password' | 'url' | 'email'
  value?: string
  defaultValue?: string
  onChangeValue?: (value: string) => void
  /**
   * @deprecated use `accessibleLabel` instead.
   */
  'aria-label'?: string
  /**
   * Accessible label rendered in a visually hidden element when no visible `label` is provided.
   */
  accessibleLabel?: string
} & Pick<
    InputHTMLAttributes<HTMLInputElement>,
    | 'onFocus'
    | 'onBlur'
    | 'name'
    | 'placeholder'
    | 'aria-labelledby'
    | 'disabled'
    | 'readOnly'
    | 'required'
    | 'autoFocus'
    | 'tabIndex'
    | 'autoComplete'
    | 'onKeyDown'
    | 'onKeyUp'
    | 'role'
    | 'aria-live'
    | 'aria-atomic'
    | 'aria-controls'
    | 'onChange'
    | 'aria-describedby'
    | 'onClick'
  >
