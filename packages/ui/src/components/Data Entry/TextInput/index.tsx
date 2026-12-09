'use client'

import { AutoFixIcon } from '@ultraviolet/icons/AutoFixIcon'
import { cn } from '@ultraviolet/utils'
import type { ChangeEventHandler } from 'react'
import { forwardRef, useCallback, useId, useImperativeHandle, useRef, useState } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import { Button } from '../../Action/Button'
import { Stack } from '../../Layout/Stack'
import { VisuallyHidden } from '../../Other/VisuallyHidden'
import { Tooltip } from '../../Overlay/Tooltip'
import { Description } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { PrefixSuffix } from './PrefixSuffix'
import { RightIcon } from './RightIcon'
import { ShowHidePassword } from './ShowHidePassword'
import type { TextInputProps } from './type'
import { textInputStyle } from './styles.css'

/**
 * This component offers an extended input HTML. The component can be controlled or uncontrolled.
 * To control the component, you need to pass the value and the `onChange` function.
 * If you don't pass the `onChange` function, the component will be uncontrolled and you can set the default value using `defaultValue`
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      id,
      className,
      tabIndex,
      value,
      onChange,
      onChangeValue,
      placeholder,
      disabled = false,
      readOnly = false,
      success,
      error,
      helper,
      tooltip,
      label,
      autoFocus,
      required = false,
      'data-testid': dataTestId,
      name,
      onFocus,
      onBlur,
      clearable = false,
      labelDescription,
      type = 'text',
      prefix,
      suffix,
      size = 'large',
      loading,
      onRandomize,
      minLength,
      maxLength,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-label': ariaLabel,
      accessibleLabel,
      autoComplete,
      role,
      onKeyDown,
      onKeyUp,
      'aria-live': ariaLive,
      'aria-atomic': ariaAtomic,
      'aria-controls': ariaControls,
      defaultValue,
      style,
      onClick,
    },
    ref,
  ) => {
    const localId = useId()
    const helperId = useId()
    const accessibleLabelComputed = accessibleLabel ?? ariaLabel

    const [localValue, setLocalValue] = useState(defaultValue)
    const inputRef = useRef<HTMLInputElement>(null)
    useImperativeHandle(ref, () => inputRef.current!)

    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    const computedType = type === 'password' && isPasswordVisible ? 'text' : type

    const onChangeCallback: ChangeEventHandler<HTMLInputElement> = useCallback(
      event => {
        onChange?.(event)
        onChangeValue?.(event.target.value)
        setLocalValue(event.target.value)
      },
      [onChange, onChangeValue],
    )

    const computedValue = value ?? localValue
    const computedClearable = clearable && !!computedValue

    return (
      <Stack className={className} gap={0.5}>
        {label || labelDescription ? (
          <Label
            htmlFor={id ?? localId}
            id={ariaLabelledBy}
            labelDescription={labelDescription}
            required={required}
            size={size}
          >
            {label}
          </Label>
        ) : null}
        {accessibleLabelComputed && !label ? (
          <VisuallyHidden as="label" htmlFor={id ?? localId}>
            {accessibleLabelComputed}
          </VisuallyHidden>
        ) : null}
        <Tooltip text={tooltip}>
          <div
            className={cn(textInputStyle.inputWrapper, textInputStyle.inputWrapperSizes[size])}
            data-disabled={disabled}
            data-error={!!error}
            data-readonly={readOnly}
            data-success={!!success}
          >
            <PrefixSuffix content={prefix} disabled={disabled} size={size} type="prefix" />
            <input
              aria-busy={loading || undefined}
              aria-invalid={!!error}
              aria-describedby={ariaDescribedBy || (hasHelperText(helper, error, success) ? helperId : undefined)}
              aria-controls={ariaControls}
              aria-labelledby={ariaLabelledBy}
              aria-live={ariaLive}
              aria-atomic={ariaAtomic}
              autoComplete={autoComplete}
              autoFocus={autoFocus}
              className={textInputStyle.input}
              data-size={size}
              role={role}
              data-testid={dataTestId}
              defaultValue={defaultValue}
              disabled={disabled}
              id={id ?? localId}
              maxLength={maxLength}
              minLength={minLength}
              name={name}
              onBlur={onBlur}
              onChange={onChangeCallback}
              onFocus={onFocus}
              onKeyDown={onKeyDown}
              onKeyUp={onKeyUp}
              onClick={onClick}
              placeholder={placeholder}
              readOnly={readOnly}
              ref={inputRef}
              required={required}
              style={style}
              tabIndex={tabIndex}
              type={computedType}
              value={value}
            />
            <RightIcon
              computedClearable={computedClearable}
              computedValue={computedValue}
              disabled={disabled}
              error={error}
              inputRef={inputRef}
              loading={loading}
              onChangeCallback={onChangeCallback}
              setLocalValue={setLocalValue}
              size={size}
              success={success}
              label={label ?? accessibleLabelComputed ?? ''}
            />
            <PrefixSuffix content={suffix} disabled={disabled} size={size} type="suffix" />
            {type === 'password' ? (
              <ShowHidePassword
                data-testid={dataTestId}
                disabled={disabled}
                isPasswordVisible={isPasswordVisible}
                setIsPasswordVisible={setIsPasswordVisible}
                size={size}
                label={label ?? accessibleLabelComputed ?? ''}
              />
            ) : null}
            {onRandomize ? (
              <Stack alignItems="center" className={textInputStyle.ctaSuffix} direction="row">
                <Button
                  disabled={disabled}
                  onClick={onRandomize}
                  sentiment="neutral"
                  size={size === 'small' ? 'xsmall' : 'small'}
                  variant="ghost"
                  accessibleLabel={`Randomize ${label ?? accessibleLabelComputed ?? ''}`}
                >
                  <AutoFixIcon />
                </Button>
              </Stack>
            ) : null}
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

TextInput.displayName = 'TextInput'
