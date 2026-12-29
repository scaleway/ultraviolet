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
import { ToggleGroupContext } from './Context'
import { ToggleGroupToggle } from './SingleToggle'
import { toggleGroupStyle } from './styles.css'

type ToggleGroupProps = CommonProps & {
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
  Pick<InputHTMLAttributes<HTMLInputElement>, 'required' | 'aria-describedby'>

const ToggleGroupComponent = ({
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
}: ToggleGroupProps) => {
  const contextValue = useMemo(
    () => ({
      error: !!error,
      groupName: name,
      groupValues: value ?? [],
      onChange,
    }),
    [name, value, onChange, error],
  )
  const helperId = useId()

  return (
    <ToggleGroupContext.Provider value={contextValue}>
      <Stack gap={1}>
        <fieldset
          className={cn(className, toggleGroupStyle.fieldset)}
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
            <Stack direction={direction} gap={2}>
              {children}
            </Stack>
          </Stack>
        </fieldset>
        <Description helper={helper} error={error} id={ariaDescribedBy ?? helperId} />
      </Stack>
    </ToggleGroupContext.Provider>
  )
}

type SelectableCardOptionGroupType = typeof ToggleGroupComponent & {
  Toggle: typeof ToggleGroupToggle
}

export const ToggleGroup: SelectableCardOptionGroupType = Object.assign(ToggleGroupComponent, {
  Toggle: ToggleGroupToggle,
})

ToggleGroupComponent.displayName = 'ToggleGroup'
