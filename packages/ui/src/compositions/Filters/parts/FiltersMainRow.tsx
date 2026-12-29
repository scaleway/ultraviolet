import { AdjustmentsHorizontalIcon } from '@ultraviolet/icons'
import { cn } from '@ultraviolet/utils'
import { useMemo } from 'react'
import type { ComponentProps, ComponentType } from 'react'
import { Button } from '../../../components/Action/Button'
import { Row } from '../../../components/Layout/Row'
import { Stack } from '../../../components/Layout/Stack'
import type { CommonProps } from '../../../types'
import type { AnyObject, FilterComponentProps, FilterConfig } from '../types'
import { AbstractFilter } from './AbstractFilter'
import { useFiltersContext } from './FiltersProvider'
import { getValueWithDefaultIfEmptyString, isFilterConfigGroup } from './helpers'
import { filterStyles } from './styles.css'

export type MainRowProps<V extends AnyObject = AnyObject> = CommonProps & {
  config: FilterConfig<V>[]
  components?: Record<string, ComponentType<FilterComponentProps>>
  labels: {
    seeAll?: string
    clearAll: string
  }
  layout?: {
    mainFilters?: (keyof V)[]
    size?: 'large' | 'medium'
    templateColumns?: ComponentProps<typeof Row>['templateColumns']
    hideClearAll?: boolean
  }
}

export const FiltersMainRow = <V extends AnyObject>({
  config,
  components,
  labels,
  layout,
  className,
  id,
}: MainRowProps<V>) => {
  const { filters, openDrawer } = useFiltersContext()

  const configItems = useMemo(() => config.flatMap(item => (isFilterConfigGroup(item) ? item.items : [item])), [config])
  const mainFiltersNames = useMemo(
    () => layout?.mainFilters ?? configItems.map(item => item.name).slice(0, 3),
    [configItems, layout],
  )
  const mainFilters = useMemo(
    () => mainFiltersNames.map(name => configItems.find(item => item.name === name)).filter(item => item !== undefined),
    [mainFiltersNames, configItems],
  )

  const shouldDisplayDrawer = configItems.some(item => !mainFiltersNames.includes(item.name))
  const defaultSize = mainFilters.some(item => item.type === 'slider') ? 'large' : 'medium'
  const filterSize = layout?.size ?? defaultSize

  const handleMainFilterChange = (key: string, value: unknown) => {
    const newValue = getValueWithDefaultIfEmptyString(key, value, filters.defaultValues)
    filters.setValue(key, newValue)
    filters.submit({ [key]: newValue })
  }

  const handleReset = () => {
    filters.reset()
    filters.submit(filters.defaultValues)
  }

  return (
    <Row
      className={cn(filterStyles.mainRow, className)}
      alignItems="end"
      gap={2}
      id={id}
      templateColumns={layout?.templateColumns ?? 'repeat(auto-fit, minmax(200px, 1fr))'}
    >
      {mainFilters.map(configItem => (
        <AbstractFilter
          value={filters.lastSubmittedValues[configItem.name]}
          values={filters.lastSubmittedValues}
          config={configItem}
          size={filterSize}
          directionContext="row"
          key={configItem.name}
          onChange={value => handleMainFilterChange(configItem.name, value)}
          customComponents={components}
        />
      ))}

      {shouldDisplayDrawer || !layout?.hideClearAll ? (
        <Stack direction="row" gap={2} alignItems="center">
          {shouldDisplayDrawer ? (
            <Button onClick={openDrawer} size={filterSize} variant="outlined">
              <AdjustmentsHorizontalIcon aria-hidden="true" /> {labels.seeAll}
              {filters.appliedFilters.length > 0 ? ` (${filters.appliedFilters.length})` : null}
            </Button>
          ) : null}
          {layout?.hideClearAll ? null : (
            <Button
              onClick={handleReset}
              size={filterSize}
              variant="ghost"
              disabled={filters.appliedFilters.length === 0}
            >
              {labels.clearAll}
            </Button>
          )}
        </Stack>
      ) : null}
    </Row>
  )
}
