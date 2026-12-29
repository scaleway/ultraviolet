'use client'

import { cn } from '@ultraviolet/utils'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { useId, useMemo } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { Description } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { Text } from '../../Typography/Text'
import { RadioGroupContext } from './Context'
import { RadioGroupRadio } from './SingleRadio'
import { radioGRoupStyle } from './styles.css'

type RadioGroupProps = CommonProps & {
  legend?: string
  legendDescription?: ReactNode
  value: string | number
  helper?: ReactNode
  error?: ReactNode
  direction?: 'row' | 'column'
  children: ReactNode
  description?: ReactNode
  size?: 'small' | 'medium'
} & Required<Pick<InputHTMLAttributes<HTMLInputElement>, 'onChange'>> &
  Pick<InputHTMLAttributes<HTMLInputElement>, 'required' | 'name' | 'aria-describedby'>

/**
 * RadioGroup is a component that allows users to select one option from a list of options using radio.
 */
const RadioGroupComponent = ({
  legend,
  legendDescription,
  value,
  className,
  id,
  helper,
  error,
  direction = 'column',
  children,
  onChange,
  name,
  description,
  required = false,
  size = 'medium',
  style,
  'data-testid': dataTestId,
  'aria-describedby': ariaDescribedBy,
}: RadioGroupProps) => {
  const contextValue = useMemo(
    () => ({
      error: !!error,
      groupName: name,
      groupValue: value,
      onChange,
      required,
      size,
    }),
    [name, value, onChange, required, error, size],
  )
  const helperId = useId()

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <Stack gap={1}>
        <fieldset
          className={cn(className, radioGRoupStyle.fieldset)}
          data-testid={dataTestId}
          id={id}
          style={style}
          aria-describedby={ariaDescribedBy || (hasHelperText(helper, error) ? helperId : undefined)}
        >
          <Stack gap={1.5}>
            {legend || description ? (
              <Stack gap={0.5}>
                {legend ? (
                  <Label
                    as="legend"
                    labelDescription={legendDescription}
                    required={required}
                    size={size === 'medium' ? 'large' : 'small'}
                  >
                    {legend}
                  </Label>
                ) : null}
                {description ? (
                  <Text
                    as={typeof description === 'string' ? 'p' : 'div'}
                    prominence="weak"
                    sentiment="neutral"
                    variant="bodySmall"
                  >
                    {description}
                  </Text>
                ) : null}
              </Stack>
            ) : null}
            <Stack alignItems="flex-start" direction={direction} gap={direction === 'column' ? 1 : 2}>
              {children}
            </Stack>
          </Stack>
        </fieldset>
        <Description helper={helper} error={error} id={ariaDescribedBy ?? helperId} />
      </Stack>
    </RadioGroupContext.Provider>
  )
}

type SelectableCardOptionGroupType = typeof RadioGroupComponent & {
  Radio: typeof RadioGroupRadio
}

RadioGroupComponent.displayName = 'RadioGroup'

export const RadioGroup: SelectableCardOptionGroupType = Object.assign(RadioGroupComponent, {
  Radio: RadioGroupRadio,
})
