'use client'

import { cn } from '@ultraviolet/utils'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { useId, useMemo } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import type { CommonProps } from '../../../types'
import { Row } from '../../Layout/Row'
import { Stack } from '../../Layout/Stack'
import { Description } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { SelectableCardGroupContext } from './Context'
import { CardSelectableCard } from './SingleCard'
import { selectableCardGroupStyle } from './styles.css'

type SelectableCardGroupProps = CommonProps & {
  legend?: string
  legendDescription?: ReactNode
  value: string | number | (string | number)[]
  helper?: ReactNode
  error?: ReactNode
  columns?: number
  children: ReactNode
  type: 'radio' | 'checkbox'
  size?: 'small' | 'medium' | 'large'
  required?: boolean
  showTick?: boolean
  name?: string
} & Required<Pick<InputHTMLAttributes<HTMLInputElement>, 'onChange'>> &
  Pick<InputHTMLAttributes<HTMLInputElement>, 'aria-describedby'>

/**
 * SelectableCardGroup is a component that allows users to select cards from a list of cards using SelectableCard.
 */
const SelectableCardGroupComponent = ({
  legend,
  legendDescription,
  value,
  className,
  id,
  helper,
  error,
  columns = 1,
  children,
  onChange,
  name,
  required = false,
  type,
  size = 'large',
  showTick = false,
  style,
  'data-testid': dataTestId,
  'aria-describedby': ariaDescribedBy,
}: SelectableCardGroupProps) => {
  const contextValue = useMemo(
    () => ({
      error: !!error,
      groupName: name,
      groupValue: value,
      onChange,
      required,
      showTick,
      size,
      type,
    }),
    [name, value, onChange, required, type, showTick, size, error],
  )
  const helperId = useId()

  return (
    <SelectableCardGroupContext.Provider value={contextValue}>
      <Stack gap={0.5}>
        <fieldset
          className={cn(className, selectableCardGroupStyle.fieldset)}
          data-testid={dataTestId}
          id={id}
          style={style}
          aria-describedby={ariaDescribedBy || (hasHelperText(helper, error) ? helperId : undefined)}
        >
          <Stack gap={0.5}>
            {legend ? (
              <Label as="legend" labelDescription={legendDescription} required={required} size={size}>
                {legend}
              </Label>
            ) : null}
            <Row gap={2} templateColumns={`repeat(${columns}, minmax(0, 1fr))`}>
              {children}
            </Row>
          </Stack>
        </fieldset>
        <Description helper={helper} error={error} id={ariaDescribedBy ?? helperId} />
      </Stack>
    </SelectableCardGroupContext.Provider>
  )
}

type SelectableCardOptionGroupType = typeof SelectableCardGroupComponent & {
  Card: typeof CardSelectableCard
}

SelectableCardGroupComponent.displayName = 'SelectableCardGroup'

export const SelectableCardGroup: SelectableCardOptionGroupType = Object.assign(SelectableCardGroupComponent, {
  Card: CardSelectableCard,
})
