import { CheckCircleIcon } from '@ultraviolet/icons/CheckCircleIcon'
import { CloseIcon } from '@ultraviolet/icons/CloseIcon'
import { cn } from '@ultraviolet/utils'
import { useState } from 'react'
import { Badge } from '../../components/Badges/Badge'
import { Stack } from '../../components/Layout/Stack'
import { Text } from '../../components/Typography/Text'
import type { CommonProps } from '../../types'
import { FeatureHint } from './FeatureHint'
import PlansLocales from './locales/en'
import { PlanHeader } from './PlanHeader'
import type { Feature, PlanType } from './types'
import { plansStyle } from './styles.css'

type PlansProps<T extends string> = CommonProps & {
  fieldName?: string
  onChange?: (newPlanValue: string | undefined) => void
  value?: string
  features: Feature<T>[]
  plans: PlanType<T>[]
  hideFeatureText?: boolean
  hideLabels?: boolean
  locales?: Record<keyof typeof PlansLocales, string>
  /** Highlights a plan. Use plan value and define the content of the highlight badge */
  highlight?: { plan: string; content: string }
}

/**
 * Allows users to compare different offers, providing varying features and pricing options to suit different needs.
 */
export const Plans = <T extends string>({
  fieldName,
  onChange,
  value,
  features,
  plans,
  hideFeatureText = false,
  hideLabels = false,
  locales = PlansLocales,
  id,
  style,
  highlight,
  className,
  'data-testid': dataTestId,
}: PlansProps<T>) => {
  const hasCardBehavior = !!(fieldName && onChange)
  const [hoveredPlan, setHoveredPlan] = useState<string>()

  return (
    <table className={cn(plansStyle.plans, className)} id={id} style={style} data-testid={dataTestId}>
      <thead>
        <tr>
          <td className={plansStyle.cell({ hide: hideLabels })}>
            {hideFeatureText ? null : (
              <Text as="span" variant="headingSmallStrong">
                {locales['plans.features']}
              </Text>
            )}
          </td>
          {plans.map(plan => {
            const computedDisabled = !!(plan.outOfStock || plan.disabled)
            const selectable = hasCardBehavior && !computedDisabled
            const isHighlighted = plan.value === highlight?.plan
            const hoverPlan = (newValue?: string) => {
              if (selectable) {
                setHoveredPlan(newValue)
              }
            }

            return (
              <td
                className={plansStyle.cell({
                  activeColor: value === plan.value || hoveredPlan === plan.value,
                  disabled: computedDisabled,
                  hideLabels,
                  selectable,
                })}
                key={plan.value}
                onBlur={() => hoverPlan()}
                onClick={selectable ? () => onChange(plan.value) : undefined}
                onFocus={() => hoverPlan(plan.value)}
                onKeyDown={event => {
                  if ([' ', 'Enter'].includes(event.key) && selectable) {
                    onChange(plan.value)
                  }
                }}
                onMouseOut={() => hoverPlan()}
                onMouseOver={() => hoverPlan(plan.value)}
              >
                {plan.outOfStock ? (
                  <Badge className={plansStyle.outOfStockBadge} size="small">
                    {locales['plans.outOfStock']}
                  </Badge>
                ) : null}
                {plan.header.quotas && !plan.outOfStock ? (
                  <Badge className={plansStyle.outOfStockBadge} size="small">
                    {plan.header.quotas}
                  </Badge>
                ) : null}
                {isHighlighted && !plan.outOfStock && !plan.header.quotas ? (
                  <Badge className={plansStyle.outOfStockBadge} prominence="strong" sentiment="primary" size="small">
                    {highlight.content}
                  </Badge>
                ) : null}
                <PlanHeader
                  currentPlanValue={value}
                  disabled={computedDisabled}
                  fieldName={fieldName}
                  onChange={onChange}
                  plan={plan}
                  locales={locales}
                />
              </td>
            )
          })}
        </tr>
      </thead>
      <tbody>
        {features.map(feature => {
          if ('group' in feature) {
            return (
              <tr className={hideLabels ? plansStyle.rowHidden : ''} key={feature.group}>
                <td className={plansStyle.cell({})}>
                  <Stack alignItems="center" direction="row" gap={1}>
                    <Text as="p" className={plansStyle.uppercaseText} sentiment="neutral" variant="bodySmallStronger">
                      {feature.group}
                    </Text>
                    <FeatureHint hint={feature.hint} />
                  </Stack>
                </td>
                {plans.map(plan => (
                  <td
                    className={plansStyle.cell({
                      activeColor: value === plan.value || hoveredPlan === plan.value,
                      disabled: plan.outOfStock || plan.disabled,
                      hide: hideLabels,
                    })}
                    key={plan.value}
                  />
                ))}
              </tr>
            )
          }

          const featureKey = feature.key ?? ''

          return (
            <tr key={feature.key}>
              <td className={plansStyle.cell({ hide: hideLabels })}>
                <Stack>
                  <Stack alignItems="center" direction="row" gap={1}>
                    <Text as="p" variant="bodyStrong">
                      {feature.text}
                    </Text>
                    <FeatureHint hint={feature.hint} />
                  </Stack>
                  {feature.description ? (
                    <Text as="div" placement="start" prominence="weak" sentiment="neutral" variant="caption">
                      {feature.description}
                    </Text>
                  ) : null}
                </Stack>
              </td>
              {plans.map(plan => {
                const computedDisabled = plan.outOfStock || plan.disabled
                const selectable = hasCardBehavior && !computedDisabled

                const hoverPlan = (newValue?: string) => {
                  if (selectable) {
                    setHoveredPlan(newValue)
                  }
                }

                return (
                  <td
                    className={plansStyle.cell({
                      activeColor: value === plan.value || hoveredPlan === plan.value,
                      disabled: computedDisabled,
                      hideLabels,
                      selectable,
                    })}
                    data-testid={`${plan.value}-${feature.key}`}
                    key={plan.value}
                    onBlur={() => {}}
                    onClick={selectable ? () => onChange(plan.value) : undefined}
                    onFocus={() => {}}
                    onKeyDown={() => {}}
                    onMouseOut={() => hoverPlan()}
                    onMouseOver={() => hoverPlan(plan.value)}
                  >
                    {plan.data[featureKey] === false ? (
                      <CloseIcon disabled={computedDisabled} prominence="weak" sentiment="neutral" size="large" />
                    ) : null}
                    {plan.data[featureKey] === true ? (
                      <CheckCircleIcon disabled={computedDisabled} sentiment="success" size="medium" />
                    ) : null}
                    {typeof plan.data[featureKey] === 'boolean' ? null : (
                      <Text as="span" disabled={computedDisabled} sentiment="neutral" variant="body">
                        {plan.data[featureKey]}
                      </Text>
                    )}
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

Plans.displayName = 'Plans'
