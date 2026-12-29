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
import { CheckboxGroupContext } from './Context'
import { CheckboxGroupCheckbox } from './SingleCheckbox'
import { checkboxGroupStyle } from './styles.css'

type CheckboxGroupProps = CommonProps & {
  legend?: string
  legendDescription?: ReactNode
  value?: string[]
  helper?: ReactNode
  error?: ReactNode
  direction?: 'row' | 'column'
  children: ReactNode
  required?: boolean
  description?: ReactNode
} & Required<Pick<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'name'>> &
  Pick<InputHTMLAttributes<HTMLInputElement>, 'required' | 'style' | 'aria-describedby'>

/**
 * CheckboxGroup is a component that groups a set of checkboxes together with a legend and helper/error text.
 */
const CheckboxGroup = ({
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
  style,
  'data-testid': dataTestId,
  'aria-describedby': ariaDescribedBy,
}: CheckboxGroupProps) => {
  const contextValue = useMemo(
    () => ({
      error: !!error,
      groupName: name,
      groupValues: value ?? [],
      onChange,
      required,
    }),
    [name, value, onChange, required, error],
  )

  const helperId = useId()

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      <Stack gap={1}>
        <fieldset
          className={cn(className, checkboxGroupStyle.fieldset)}
          data-testid={dataTestId}
          id={id}
          style={style}
          aria-describedby={ariaDescribedBy || (hasHelperText(helper, error) ? helperId : undefined)}
        >
          <Stack gap={1.5}>
            {legend || description ? (
              <Stack gap={0.5}>
                {legend ? (
                  <Label as="legend" labelDescription={legendDescription} required={required}>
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
            <Stack direction={direction} gap={direction === 'column' ? 1 : 2}>
              {children}
            </Stack>
          </Stack>
        </fieldset>
        <Description helper={helper} error={error} id={ariaDescribedBy ?? helperId} />
      </Stack>
    </CheckboxGroupContext.Provider>
  )
}

CheckboxGroup.displayName = 'CheckboxGroup'
CheckboxGroup.Checkbox = CheckboxGroupCheckbox

export { CheckboxGroupCheckbox, CheckboxGroup }
