import type { ChangeEventHandler, CSSProperties, FocusEventHandler, ReactElement, ReactNode, RefObject } from 'react'
import type { CommonProps, LabelProp } from '../../../types'

/**
 * @deprecated The `toggle` type is deprecated and will be removed in a future version. Use the `checkbox` type or a `Card` + `Toggle` component instead.
 */
export type DeprecatedToggleType = 'toggle'

export type SelectableCardProps = CommonProps & {
  name?: string
  children?: (({ disabled, checked }: Pick<SelectableCardProps, 'checked' | 'disabled'>) => ReactNode) | ReactNode
  value: string | number
  onChange: ChangeEventHandler<HTMLInputElement>
  showTick?: boolean
  type?: 'radio' | 'checkbox' | DeprecatedToggleType
  disabled?: boolean
  checked?: boolean
  isError?: boolean
  onFocus?: FocusEventHandler<HTMLInputElement>
  onBlur?: FocusEventHandler<HTMLInputElement>
  tooltip?: string
  indented?: boolean
  labelDescription?: ReactNode
  labelDescriptionAlignment?: 'right' | 'left'
  size?: 'small' | 'medium' | 'large'
} & (
    | {
        illustration?: ReactElement<{ style?: CSSProperties }>
        productIcon?: never
      }
    | {
        productIcon?: ReactElement<{ style?: CSSProperties }>
        illustration?: never
      }
  ) &
  LabelProp

export type MultiStateProps = Pick<
  SelectableCardProps,
  | 'type'
  | 'checked'
  | 'isError'
  | 'id'
  | 'disabled'
  | 'onFocus'
  | 'label'
  | 'aria-label'
  | 'onChange'
  | 'name'
  | 'showTick'
  | 'onBlur'
  | 'value'
  | 'size'
> & {
  innerRef: RefObject<HTMLInputElement | null>
}
