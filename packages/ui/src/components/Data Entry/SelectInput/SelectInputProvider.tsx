'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import type { Dispatch, ReactNode, RefObject, SetStateAction } from 'react'
import {
  clearAllAction,
  resetAction,
  selectAllAction,
  selectGroupAction,
  selectOptionAction,
  updateAction,
} from './reducerFunctions'
import type { DataType, OptionType, ReducerAction, ReducerState } from './types'

type SelectInputProviderProps<IsMulti extends true | false> = {
  options: DataType
  selectAll?: { label: ReactNode; description?: string }
  children: ReactNode
  value?: string | string[]
  size: 'small' | 'medium' | 'large'
  selectAllGroup: boolean
  numberOfOptions: number
  numberOfDisabledOptions: number
  multiselect: IsMulti
  refSelect?: RefObject<HTMLDivElement | null>
  onChange?: IsMulti extends true ? (value: string[]) => void : (value: string) => void
  onOpen?: () => void
  onSearch?: (search: string) => void
}

type ContextProps = {
  options: DataType
  setDisplayedOptions: Dispatch<SetStateAction<DataType>>
<<<<<<< HEAD
=======
  onSearch?: (search: string) => void
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
  isDropdownVisible: boolean
  setIsDropdownVisible: (bool: boolean) => void
  searchInput: string
  setSearchInput: (search: string) => void
  onSearch?: (search: string) => void
  selectAll?: { label: ReactNode; description?: string }
  selectAllGroup: boolean
  numberOfOptions: number
  numberOfDisabledOptions: number
  displayedOptions: DataType
  selectedData: ReducerState
  size: 'small' | 'medium' | 'large'
  setSelectedData: Dispatch<ReducerAction>
} & (
  | {
      multiselect: true
      onChange?: (value: string[]) => void
    }
  | {
      multiselect: false
      onChange?: (value: string) => void
    }
)

const SelectInputContext = createContext<ContextProps>({
  displayedOptions: [],
  isDropdownVisible: false,
  multiselect: false,
  numberOfOptions: 0,
  numberOfDisabledOptions: 0,
  onChange: () => {},
<<<<<<< HEAD
  setSearchInput: () => {},
  onSearch: () => {},
=======
  onSearch: undefined,
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
  options: [],
  searchInput: '',
  selectAll: { label: '' },
  selectAllGroup: false,
  selectedData: { selectedGroups: [], selectedValues: [] },
  setIsDropdownVisible: () => {},
  setSelectedData: () => {},
  setDisplayedOptions: () => {},
  size: 'large',
})

export const useSelectInput = () => useContext(SelectInputContext)

<<<<<<< HEAD
export const SelectInputProvider = <T extends true | false>({
=======
type SelectInputProviderProps<IsMulti extends boolean> = {
  options: DataType
  selectAll?: { label: ReactNode; description?: string }
  children: ReactNode
  value?: string | string[]
  size: 'small' | 'medium' | 'large'
  selectAllGroup: boolean
  numberOfOptions: number
  numberOfDisabledOptions: number
  multiselect: IsMulti
  refSelect?: RefObject<HTMLDivElement | null>
  onChange?: IsMulti extends true ? (value: string[]) => void : (value: string) => void
  onOpen?: () => void
  onSearch?: (search: string) => void
}

export const SelectInputProvider = <T extends boolean>({
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
  options,
  multiselect,
  selectAll,
  value,
  selectAllGroup,
  numberOfOptions,
  numberOfDisabledOptions,
  children,
  onChange,
  refSelect,
  onOpen,
  onSearch,
  size,
}: SelectInputProviderProps<T>) => {
  const currentValue = useMemo(() => {
    if (value) {
      if (Array.isArray(value)) {
        return value
      }

      return [value]
    }

    return []
  }, [value])

  const selectedGroups = useMemo(() => {
    if (Array.isArray(options)) {
      return []
    }

    return Object.keys(options).filter(group =>
      options[group].every(groupOption => currentValue.includes(groupOption.value)),
    )
  }, [currentValue, options])

  const [displayedOptions, setDisplayedOptions] = useState(options)
  const [isDropdownVisible, setIsDropdownVisible] = useState(false)
  const [searchInput, setSearchInput] = useState('')

  const handleDropDownVisible = useCallback(
    (newValue: boolean) => {
      setIsDropdownVisible(newValue)
      if (newValue) {
        onOpen?.()
      }
      if (!newValue && refSelect) {
        refSelect.current?.focus()
      }
    },
    [refSelect, onOpen],
  )

  const allValues: OptionType[] = useMemo(() => {
    if (!Array.isArray(options)) {
      return Object.keys(options).flatMap((group: string) => options[group].filter(option => !option.disabled))
    }

    return options.filter(option => !option.disabled)
  }, [options])

  const allGroups: string[] = useMemo(() => {
    if (!Array.isArray(options)) {
      return Object.keys(options)
    }

    return []
  }, [options])
  const reducer = (state: ReducerState, action: ReducerAction): ReducerState => {
    switch (action.type) {
      case 'selectAll': {
        return selectAllAction(state, allGroups, allValues, numberOfOptions, numberOfDisabledOptions)
      }

      case 'selectGroup': {
        return selectGroupAction(state, action.selectedGroup, options)
      }

      case 'selectOption': {
        return selectOptionAction(state, options, multiselect, action.clickedOption, action.group)
      }

      case 'clearAll': {
        return clearAllAction()
      }

      case 'update': {
        return updateAction(state, options)
      }

      case 'reset': {
        return resetAction(action.selectedGroups, action.selectedValues)
      }

      default: {
        return state
      }
    }
  }

  const [selectedData, setSelectedData] = useReducer(reducer, {
    selectedGroups,
    selectedValues: currentValue,
  })

  useEffect(() => {
    setSelectedData({
      selectedGroups,
      selectedValues: currentValue,
      type: 'reset',
    })
  }, [currentValue, selectedGroups])

<<<<<<< HEAD
  const providerValue = useMemo(() => {
    const commonContextProps = {
      displayedOptions,
=======
  const providerValue = useMemo(
    () =>
      ({
        displayedOptions,
        isDropdownVisible,
        multiselect,
        numberOfOptions,
        numberOfDisabledOptions,
        onChange,
        onSearch,
        options,
        searchInput,
        selectAll,
        selectAllGroup,
        selectedData,
        setIsDropdownVisible: handleDropDownVisible,
        setSearchInput,
        setSelectedData,
        setDisplayedOptions,
        size,
      }) as ContextProps,
    [
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
      isDropdownVisible,
      numberOfOptions,
      numberOfDisabledOptions,
      options,
      searchInput,
      selectAll,
      selectAllGroup,
      selectedData,
      setIsDropdownVisible: handleDropDownVisible,
      setSearchInput,
      onSearch,
      setSelectedData,
      setDisplayedOptions,
      size,
<<<<<<< HEAD
    }

    // to avoid  casting on the full context object
    return multiselect
      ? {
          ...commonContextProps,
          multiselect: multiselect as true,
          onChange: onChange as ((value: string[]) => void) | undefined,
        }
      : {
          ...commonContextProps,
          multiselect: multiselect as false,
          onChange: onChange as ((value: string) => void) | undefined,
        }
  }, [
    isDropdownVisible,
    handleDropDownVisible,
    searchInput,
    options,
    multiselect,
    selectAll,
    selectAllGroup,
    numberOfOptions,
    displayedOptions,
    selectedData,
    size,
    onChange,
    onSearch,
    setSearchInput,
    numberOfDisabledOptions,
  ])
=======
      onChange,
      onSearch,
      numberOfDisabledOptions,
    ],
  )
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)

  return <SelectInputContext.Provider value={providerValue}>{children}</SelectInputContext.Provider>
}
