'use client'

import { isFuzzyMatch, normalizeString } from '@scaleway/fuzzy-search'
import { SearchIcon } from '@ultraviolet/icons/SearchIcon'
import { cn, useDebouncedCallback } from '@ultraviolet/utils'
<<<<<<< HEAD
import type { ChangeEventHandler, Dispatch, KeyboardEvent, RefObject, SetStateAction } from 'react'
=======
import type { Dispatch, KeyboardEvent, RefObject, SetStateAction } from 'react'
>>>>>>> fb59b022299 (feat(SelectInput): debounce onSearch callback with configurable delay)
import { searchInputStyle } from '../../../../styles'
import { TextInput } from '../../../TextInput'
import { OPTION_SELECTOR } from '../../constants'
import { useSelectInput } from '../../SelectInputProvider'
import type { DataType, OptionType } from '../../types'
import { computeSelectedDataMultiselect, computeSelectedDataSingleSelect } from '../helpers'
import { selectInputStyle } from '../../styles.css'

type SearchBarProps = {
  placeholder: string
  displayedOptions: DataType
  setSearchBarActive: Dispatch<SetStateAction<boolean>>
  listboxId: string
  resultCountId: string
  inputRef: RefObject<HTMLInputElement | null>
}

const getReferenceText = (option: OptionType) => {
  if (option.searchText) {
    return normalizeString(option.searchText)
  }
  if (typeof option.label === 'string') {
    return normalizeString(option.label)
  }

  return ''
}

// It uses Levenshtein distance so that the search is typo-tolerant for a simple fuzzy-search
const searchRegex = (data: OptionType[], query: string) =>
  data.filter(option => {
    const referenceText = getReferenceText(option)
    const regex = new RegExp(query, 'iu')

    return (
      (query.length > 2 ? isFuzzyMatch(query, referenceText) : referenceText.match(regex)) ||
      (typeof option.description === 'string' && option.description.match(regex)) ||
      option.value.match(regex)
    )
  })

const findClosestOption = (options: DataType, searchInput: string | undefined) => {
  if (searchInput) {
    if (Array.isArray(options)) {
      const possibleOption = [...options].find(option => !option.disabled)

      if (possibleOption) {
        return possibleOption
      }
    } else {
      const possibleOptions = { ...options }
      Object.keys(possibleOptions).map((group: string) => {
        possibleOptions[group] = possibleOptions[group].filter(option => !option.disabled)

        return null
      })
      if (Object.keys(possibleOptions).some(group => possibleOptions[group].length > 0)) {
        const firstFit = Object.keys(possibleOptions)
          .map(group => possibleOptions[group][0])
          .find(value => !!value)

        return firstFit
      }
    }
  }

  return null
}

const escapeRegExp = (string: string) => string.replaceAll(/[.*+?^{}()|[\]\\]/gu, String.raw`\$&`)

const noop = () => {}

<<<<<<< HEAD
=======
// Debounce of the onSearch callback, in milliseconds
>>>>>>> fb59b022299 (feat(SelectInput): debounce onSearch callback with configurable delay)
const SEARCH_DEBOUNCE = 300

export const SearchBar = ({
  placeholder,
  displayedOptions,
  setSearchBarActive,
  listboxId,
  resultCountId,
  inputRef,
}: SearchBarProps) => {
  const {
    onChange,
    onSearch,
    setDisplayedOptions,
<<<<<<< HEAD
    searchInput,
    setSearchInput,
=======
    setSearchInput,
    searchInput,
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
    options,
    multiselect,
    setSelectedData,
    selectedData,
    size,
  } = useSelectInput()

<<<<<<< HEAD
<<<<<<< HEAD
  const debouncedOnSearch = useDebouncedCallback(onSearch ?? noop, SEARCH_DEBOUNCE)

  const internalSearch = (search: string) => {
    if (search.length > 0) {
=======
=======
  const debouncedOnSearch = useDebouncedCallback(onSearch ?? noop, SEARCH_DEBOUNCE)

>>>>>>> fb59b022299 (feat(SelectInput): debounce onSearch callback with configurable delay)
  const handleChange = (search: string) => {
    if (onSearch) {
      debouncedOnSearch(search)
    } else if (search.length > 0) {
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
      const query = escapeRegExp(search)
      const filteredOptions = Array.isArray(options)
        ? searchRegex([...options], query)
        : Object.fromEntries(
            Object.entries(options).map(([group, groupOptions]) => [group, searchRegex(groupOptions, query)]),
          )

      setDisplayedOptions(filteredOptions)
    } else {
      setDisplayedOptions(options)
<<<<<<< HEAD
    }
  }

  const handleChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = event => {
    const search = event.target.value
    if (onSearch) {
      debouncedOnSearch(search)
    } else {
      internalSearch(search)
=======
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
    }
    setSearchInput(search)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>, search?: string) => {
    const { key } = event
    if (key === 'Enter') {
      const closestOption = findClosestOption(displayedOptions, search)

      if (closestOption) {
        if (multiselect) {
          const data = computeSelectedDataMultiselect(closestOption, options, selectedData)
          setSelectedData(data.computedData)
          onChange?.(data.onChangeData)
          return
        }
        const data = computeSelectedDataSingleSelect(closestOption, selectedData)
        setSelectedData(data.computedData)
        onChange?.(data.onChangeData)
      }
    } else if (key === 'Tab' || key === 'ArrowDown') {
      event?.preventDefault()
      const optionsDropdown = document
        .querySelector(`[id="${listboxId}"]`)
        ?.querySelectorAll<HTMLElement>(OPTION_SELECTOR)
      if (optionsDropdown?.length) {
        optionsDropdown[0].focus()
      }
    }
  }

  return (
    <TextInput
      aria-label="search-bar"
      aria-controls={listboxId}
      aria-describedby={resultCountId}
      className={cn(selectInputStyle.searchBar, searchInputStyle.searchInput)}
      data-testid="search-bar"
      onBlur={() => setSearchBarActive(false)}
      onChange={handleChange}
      onFocus={() => setSearchBarActive(true)}
      onKeyDown={event => handleKeyDown(event, searchInput)}
      placeholder={placeholder}
      prefix={<SearchIcon sentiment="neutral" prominence="weak" size="small" />}
      ref={inputRef}
      size={size === 'small' ? 'small' : 'medium'}
      value={searchInput}
    />
  )
}
