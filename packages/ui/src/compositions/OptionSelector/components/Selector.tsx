import { SelectInput } from '../../../components/Data Entry/SelectInput'
import type { DataType } from '../../../components/Data Entry/SelectInput/types'
import type { OptionSelectorProps } from '../types'
import { optionSelectorStyle } from '../styles.css'

export const Selector = ({
  isFirst,
  isHorizontal,
  disabled,
  size,
  error,
  onChange,
  options,
  readOnly,
  required,
  value,
  direction = 'horizontal',
  firstSelector: selector,
  'aria-labelledby': ariaLabelledBy,
  helperId,
}: Pick<
  OptionSelectorProps,
  'size' | 'disabled' | 'error' | 'readOnly' | 'required' | 'direction' | 'firstSelector'
> & {
  isFirst?: boolean
  isHorizontal: boolean
  onChange: (val: string) => void
  options: DataType
  value?: string
  helperId?: string
  'aria-labelledby': string
}) => (
  <SelectInput
    aria-describedby={isHorizontal ? helperId : undefined}
    aria-label={selector['aria-label']}
    className={
      isFirst ? optionSelectorStyle.firstSelectInput[direction] : optionSelectorStyle.secondSelectInput[direction]
    }
    data-testid={isFirst ? 'first-selector' : 'second-selector'}
    disabled={selector.disabled || disabled}
    emptyState={selector.emptyState}
    error={isHorizontal ? error || !!selector.error : error || selector.error}
    footer={selector.footer}
    helper={isHorizontal ? undefined : selector.helper}
    isLoading={selector.isLoading}
    label={isHorizontal ? undefined : selector.label}
    aria-labelledby={isHorizontal ? ariaLabelledBy : undefined}
    labelDescription={selector.labelDescription}
    loadMore={selector.loadMore}
    onChange={onChange}
    optionalInfoPlacement="right"
    options={options}
    placeholder={selector.placeholder}
    readOnly={readOnly}
    required={required}
    size={size}
    tooltip={selector.tooltip}
    value={value}
  />
)
