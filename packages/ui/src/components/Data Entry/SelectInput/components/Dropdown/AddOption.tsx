import { useSelectInput } from '../../SelectInputProvider'
import type { OptionType } from '../../types'
import { DisplayOption } from './Option'
import { selectInputStyle } from '../../styles.css'

export const AddOption = ({
  option,
  textVariant,
  addOption,
  searchable,
  isEmpty,
}: {
  option: OptionType
  textVariant: 'body' | 'bodySmall'
  addOption?: {
    text: string
    onClick: (searchText: string) => void
  }
  searchable?: boolean
  isEmpty?: boolean
}) => {
<<<<<<< HEAD
  const { setIsDropdownVisible, multiselect, setDisplayedOptions, searchInput, setSearchInput, onSearch } =
    useSelectInput()

  const handleOnSearch = (search: string) => {
    setSearchInput(search)
    onSearch?.(search)
  }
=======
  const { setIsDropdownVisible, multiselect, setDisplayedOptions, searchInput, setSearchInput } = useSelectInput()
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)

  if (!addOption || !searchable || !(isEmpty || searchInput)) {
    return null
  }

  const handleClickCustomValue = () => {
    const newOption = { label: searchInput, value: searchInput }
    addOption.onClick(searchInput)
    setDisplayedOptions([newOption])
    setIsDropdownVisible(multiselect)
    handleOnSearch('')
  }

  return (
    <div
      aria-selected="false"
      className={selectInputStyle.comboboxCreate}
      data-testid="add-option"
      onClick={handleClickCustomValue}
      onKeyDown={event => {
        if (['Enter', ' '].includes(event.key)) {
          handleClickCustomValue()
        }
      }}
      role="option"
      tabIndex={-1}
    >
      <DisplayOption
        descriptionDirection="row"
        option={option}
        optionalInfoPlacement="left"
        textVariant={textVariant}
      />
    </div>
  )
}
