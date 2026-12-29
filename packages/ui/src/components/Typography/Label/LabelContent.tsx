import { cn } from '@ultraviolet/utils'
import { useMemo } from 'react'
import { Stack } from '../../Layout/Stack'
import { Text } from '../Text'
import type { LabelProps } from './type'
import { labelStyle } from './styles.css'

export const LabelRequiredOrNot = ({
  children,
  required,
  id,
  size,
  htmlFor,
  as,
  sentiment,
  disabled,
  style,
  className,
  'data-testid': dataTestId,
}: LabelProps) => {
  const textPointerValue = useMemo(() => {
    if (disabled) {
      return 'disabled'
    }

    if (htmlFor && as === 'label') {
      return 'htmlFor'
    }

    return 'default'
  }, [disabled, htmlFor, as])

  if (required) {
    return (
      <Stack
        alignItems="flex-start"
        className={className}
        data-testid={dataTestId}
        direction="row"
        gap="0.5"
        style={style}
      >
        <Text
          as={as === 'label' ? 'label' : 'legend'}
          className={labelStyle.textPointer[textPointerValue]}
          disabled={disabled}
          htmlFor={htmlFor}
          id={id}
          sentiment={sentiment}
          variant={size === 'large' ? 'bodyStrong' : 'bodySmallStrong'}
        >
          {children}
        </Text>
        <Text
          aria-hidden
          as="span"
          disabled={disabled}
          sentiment="danger"
          variant={size === 'large' ? 'bodyStrong' : 'bodySmallStrong'}
        >
          *
        </Text>
      </Stack>
    )
  }

  return (
    <Text
      as={as === 'label' ? 'label' : 'legend'}
      className={cn(labelStyle.textPointer[textPointerValue], className)}
      data-testid={dataTestId}
      disabled={disabled}
      htmlFor={htmlFor}
      id={id}
      sentiment={sentiment}
      style={style}
      variant={size === 'large' ? 'bodyStrong' : 'bodySmallStrong'}
    >
      {children}
    </Text>
  )
}
