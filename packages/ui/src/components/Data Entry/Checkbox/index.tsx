'use client'

import { cn } from '@ultraviolet/utils'
import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import type { BaseFormComponentProps, CheckboxLabelProp, CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { Tooltip } from '../../Overlay/Tooltip'
import { Description } from '../../Typography/Description'
import { Text } from '../../Typography/Text'
import { CheckboxIconContainer } from './CheckboxIconContainer'
import { checkboxStyle } from './styles.css'

type CheckboxProps = CommonProps &
  BaseFormComponentProps<HTMLInputElement> &
  CheckboxLabelProp & {
    error?: ReactNode
    checked?: boolean | 'indeterminate'
    ['data-visibility']?: string
    tooltip?: string
    size?: 'default' | 'small'
  } & Pick<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onClick' | 'tabIndex' | 'value'>

/**
 * Checkbox is an input component used to select or deselect an option.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id,
      checked = false,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
      error,
      name,
      helper,
      value,
      children,
      disabled = false,
      autoFocus = false,
      className,
      'data-visibility': dataVisibility,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      required,
      'data-testid': dataTestId,
      tooltip,
      tabIndex,
      style,
      size = 'default',
    },
    ref,
  ) => {
    const uniqId = useId()
    const localId = id ?? uniqId

    const styledChildren =
      typeof children === 'string' ? (
        <Text
          as="label"
          className={checkboxStyle.label}
          htmlFor={localId}
          prominence="default"
          sentiment="neutral"
          variant={size === 'small' ? 'bodySmall' : 'body'}
          disabled={disabled}
        >
          {children}
        </Text>
      ) : (
        <label className={checkboxStyle.label} htmlFor={localId}>
          {children}
        </label>
      )
    const isCheck = checked === true ? checked : false

    const childStack =
      children || required ? (
        <Stack alignItems="start" className={checkboxStyle.labelWrapper} direction="row" gap={0.5}>
          {children ? styledChildren : null}
          {required ? (
            <Text
              aria-hidden
              as="span"
              disabled={disabled}
              sentiment="danger"
              variant={size === 'default' ? 'bodyStrong' : 'bodySmallStrong'}
            >
              *
            </Text>
          ) : null}
        </Stack>
      ) : null

    return (
      <Tooltip text={tooltip}>
        <div
          aria-disabled={disabled}
          className={cn(className, checkboxStyle.container[size])}
          data-checked={checked}
          data-error={!!error}
          data-testid={dataTestId}
          data-visibility={dataVisibility}
        >
          <span className={checkboxStyle.iconWrapper}>
            <input
              aria-checked={checked === 'indeterminate' ? 'mixed' : isCheck}
              aria-describedby={ariaDescribedBy || (hasHelperText(helper, error) ? `${localId}-hint` : undefined)}
              aria-invalid={!!error}
              aria-label={ariaLabel}
              autoFocus={autoFocus}
              checked={isCheck}
              className={checkboxStyle.input}
              disabled={disabled}
              id={localId}
              name={name}
              onBlur={onBlur}
              onChange={onChange}
              onFocus={onFocus}
              onKeyDown={onKeyDown}
              ref={ref}
              required={required}
              style={style}
              tabIndex={tabIndex}
              type="checkbox"
              value={value}
            />
            <svg
              className={checkboxStyle.icon[size]}
              fill="none"
              viewBox={size === 'small' ? '0 0 16 16' : '0 0 20 20'}
            >
              <title>{name}</title>
              <CheckboxIconContainer checked={checked} size={size} />
            </svg>
          </span>
          {children || required || helper || error ? (
            <Stack flex={1} gap={size === 'default' ? 0.5 : 0}>
              {childStack}
              <Description
                helper={helper}
                error={error}
                id={ariaDescribedBy ?? `${localId}-hint`}
                disabled={disabled && !error}
              />
            </Stack>
          ) : null}
        </div>
      </Tooltip>
    )
  },
)

Checkbox.displayName = 'Checkbox'
