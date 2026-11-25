import type { StoryFn } from '@storybook/react-vite'
import { useCallback, useState } from 'react'
import { SelectInput } from '..'
import { dataUnGrouped } from './resources'

<<<<<<< HEAD
let timeoutIdOnSearch: NodeJS.Timeout | null = null

=======
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
export const AsyncSearch: StoryFn<typeof SelectInput> = () => {
  const [options, setOptions] = useState(dataUnGrouped)
  const [isLoading, setIsLoading] = useState(false)

<<<<<<< HEAD
<<<<<<< HEAD
  // Simulates an async query with the search as a param, debounced by 300ms by the component
  const onSearch = useCallback((search: string) => {
    setIsLoading(true)
    if (timeoutIdOnSearch) {
      clearTimeout(timeoutIdOnSearch)
    }

    timeoutIdOnSearch = setTimeout(() => {
=======
  // Simulates a debounced async query, e.g. a request to an API with the search as a param
=======
  // Simulates an async query with the search as a param, debounced by 300ms by the component
>>>>>>> fb59b022299 (feat(SelectInput): debounce onSearch callback with configurable delay)
  const onSearch = useCallback((search: string) => {
    setIsLoading(true)
    setTimeout(() => {
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
      setOptions(search ? dataUnGrouped.filter(option => option.value.startsWith(search.toLowerCase())) : dataUnGrouped)
      setIsLoading(false)
    }, 500)
  }, [])

  return (
    <SelectInput
      isLoading={isLoading}
      label="Async search"
      name="async-search"
      onSearch={onSearch}
      options={options}
      placeholder="Select item"
      placeholderSearch="Search in list"
    />
  )
}

AsyncSearch.parameters = {
  docs: {
    description: {
      story: `When \`onSearch\` is provided, the search bar does not filter the options locally anymore:
<<<<<<< HEAD
<<<<<<< HEAD
it is called with the search value, debounced by 300 milliseconds,
and the consumer is responsible for updating the \`options\` prop, e.g. from an async query.
The search bar stays visible while \`isLoading\` is true so it can still be typed in.`,
=======
the callback is called with the search value on every keystroke, and the consumer is responsible
for updating the \`options\` prop, e.g. from an async query. The search bar stays visible while
\`isLoading\` is true so it can still be typed in.`,
>>>>>>> 55c6b2d32c0 (feat(SelectInput): let the consumer handle the search with onSearch)
=======
it is called with the search value, debounced by 300 milliseconds,
and the consumer is responsible for updating the \`options\` prop, e.g. from an async query.
The search bar stays visible while \`isLoading\` is true so it can still be typed in.`,
>>>>>>> fb59b022299 (feat(SelectInput): debounce onSearch callback with configurable delay)
    },
  },
}
