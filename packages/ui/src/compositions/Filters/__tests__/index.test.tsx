import { screen, waitFor, within } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { InformationIcon } from '@ultraviolet/icons'
import { describe, expect, it, vi } from 'vitest'
import { Filters, FiltersMainRow, FiltersProvider } from '..'
import { renderWithTheme } from '../../../__tests__/helpers'
import { Button, Tooltip } from '../../../components'
import type { FilterComponentProps, FilterConfig } from '../types'

export type FilterValues = {
  name: string
  status: string
  env: string[]
  price: [number, number]
  ram: [number, number]
  gpu: string
}

export const defaultValues: FilterValues = {
  name: '',
  status: '',
  env: [],
  price: [0, 1000],
  ram: [0, 64],
  gpu: '',
}

const labelDescription = (
  <Tooltip text="Info">
    <InformationIcon sentiment="neutral" />
  </Tooltip>
)

export const config: FilterConfig<FilterValues>[] = [
  {
    type: 'search',
    name: 'name',
    hideInDrawer: true,
    label: 'Name',
    labelDescription,
    debounceDuration: 500,
    placeholder: 'Type to search...',
  },
  {
    type: 'group',
    label: 'Infos',
    name: 'infos',
    items: [
      {
        type: 'select',
        name: 'status',
        label: 'Status',
        labelDescription,
        placeholder: 'Select status',
        options: [
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ],
      },
      {
        type: 'multiselect',
        name: 'env',
        label: 'Environment',
        labelDescription,
        placeholder: 'Select environment',
        options: [
          { label: 'Production', value: 'prod' },
          { label: 'Development', value: 'dev' },
          { label: 'Staging', value: 'staging' },
        ],
        searchable: true,
      },
    ],
  },
  {
    type: 'slider',
    name: 'price',
    label: 'Price',
    labelDescription,
    min: 0,
    double: true,
    max: 1000,
    step: 10,
  },
  {
    type: 'slider',
    name: 'ram',
    label: 'RAM',
    labelDescription,
    min: 0,
    max: 64,
    double: true,
  },
  {
    type: 'group',
    name: 'advanced',
    label: 'Advanced',
    labelDescription,
    expanded: true,
    items: [
      {
        name: 'gpu',
        type: 'select',
        label: 'GPU',
        options: [],
      },
    ],
  },
]

const labels = {
  clear: 'Clear',
  clearAll: 'Clear all',
  seeAll: 'All filters',
  drawerHeader: 'Filters',
  submit: 'See results',
}

describe('filters', () => {
  it('should render main row with filters', () => {
    const { asFragment } = renderWithTheme(<Filters config={config} defaultValues={defaultValues} labels={labels} />)

    expect(screen.getByRole('textbox', { name: 'Name' })).toBeVisible()
    expect(screen.getByRole('combobox', { name: 'Status' })).toBeVisible()
    expect(screen.getByRole('combobox', { name: 'Environment' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'All filters' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Clear all' })).toBeVisible()
    expect(screen.queryByRole('slider', { name: 'RAM' })).not.toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should submit immediately when updating filters in the main row', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters config={config} defaultValues={defaultValues} labels={labels} onSubmit={onSubmit} onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('combobox', { name: 'Status' }))
    await userEvent.click(screen.getByRole('option', { name: 'Active' }))

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, status: 'active' })
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, status: 'active' })
  })

  it('should submit immediately when clearing filters in the main row', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters config={config} defaultValues={defaultValues} labels={labels} onSubmit={onSubmit} onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('combobox', { name: 'Status' }))
    await userEvent.click(screen.getByRole('option', { name: 'Inactive' }))

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, status: 'inactive' })
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, status: 'inactive' })

    await userEvent.click(screen.getByRole('button', { name: 'Clear all' }))

    expect(onChange).toHaveBeenLastCalledWith(defaultValues)
    expect(onSubmit).toHaveBeenLastCalledWith(defaultValues)
  })

  it('should treat empty fields as inactive even when their default value is undefined', async () => {
    type Values = { name?: string; status?: string }

    const selectAndTextConfig: FilterConfig<Values>[] = [
      {
        type: 'search',
        name: 'name',
        label: 'Name',
        debounceDuration: 0,
      },
      {
        type: 'select',
        name: 'status',
        label: 'Status',
        clearable: true,
        options: [
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ],
      },
      {
        type: 'text',
        name: 'drawer',
        label: 'drawer',
      },
    ]

    renderWithTheme(
      <Filters
        layout={{ mainFilters: ['name', 'status'] }}
        config={selectAndTextConfig}
        defaultValues={{ name: undefined, status: undefined }}
        labels={labels}
      />,
    )

    expect(screen.getByRole('button', { name: 'Clear all' })).toBeDisabled()

    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'John')
    await userEvent.click(screen.getByRole('combobox', { name: 'Status' }))
    await userEvent.click(screen.getByRole('option', { name: 'Active' }))

    expect(screen.getByRole('button', { name: 'Clear all' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'All filters (2)' })).toBeVisible()

    const clearButtons = screen.getAllByRole('button', { name: /clear (?:name|value)/iv })
    await userEvent.click(clearButtons[0])
    await userEvent.click(clearButtons[1])

    expect(screen.getByRole('button', { name: 'All filters' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Clear all' })).toBeDisabled()
  })

  it('should replace the empty string with the default value when clearing a main row filter with an empty default', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters
        config={[{ type: 'search', name: 'name', label: 'Name', debounceDuration: 100 }]}
        defaultValues={{ name: undefined }}
        labels={labels}
        onSubmit={onSubmit}
        onChange={onChange}
      />,
    )

    const nameInput = screen.getByRole('textbox', { name: 'Name' })
    await userEvent.type(nameInput, 'John')
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({ name: 'John' }))

    await userEvent.click(screen.getByRole('button', { name: 'Clear Name' }))
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({ name: undefined }))
    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith({ name: undefined }))
  })

  it('should keep the empty string when the default value is not empty', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters
        config={[{ type: 'search', name: 'name', label: 'Name', debounceDuration: 100 }]}
        defaultValues={{ name: 'default' }}
        labels={labels}
        onSubmit={onSubmit}
        onChange={onChange}
      />,
    )

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('default')

    await userEvent.clear(screen.getByRole('textbox', { name: 'Name' }))
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({ name: '' }))
    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith({ name: '' }))
  })

  it('should replace the empty string with the default value when clearing a drawer filter with an empty default', async () => {
    const onChange = vi.fn()

    renderWithTheme(
      <Filters
        config={[
          {
            type: 'text',
            name: 'drawer',
            label: 'Drawer filter',
            debounceDuration: 100,
            clearable: true,
          },
        ]}
        defaultValues={{ drawer: null }}
        labels={labels}
        onChange={onChange}
        layout={{ mainFilters: [] }}
      />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))

    await userEvent.type(screen.getByRole('textbox', { name: 'Drawer filter' }), 'John')
    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith({ drawer: 'John' }))

    await userEvent.click(screen.getByRole('button', { name: 'Clear Drawer filter' }))
    await waitFor(() => expect(onChange).toHaveBeenLastCalledWith({ drawer: null }))
  })

  it('should submit only after clicking the submit button in the drawer', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()
    const onDrawerOpen = vi.fn()

    renderWithTheme(
      <Filters
        config={config}
        defaultValues={defaultValues}
        labels={labels}
        onSubmit={onSubmit}
        onChange={onChange}
        onDrawerOpen={onDrawerOpen}
      />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))

    expect(onDrawerOpen).toHaveBeenCalledTimes(1)

    await userEvent.click(screen.getByRole('radio', { name: 'Inactive' }))

    expect(onChange).toHaveBeenLastCalledWith({ ...defaultValues, status: 'inactive' })
    expect(onSubmit).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'See results' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, status: 'inactive' })
  })

  it('should discard edits in the drawer when closing without validating', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters config={config} defaultValues={defaultValues} labels={labels} onSubmit={onSubmit} onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))

    await userEvent.click(screen.getByRole('checkbox', { name: 'Production' }))

    expect(onChange).toHaveBeenLastCalledWith({ ...defaultValues, env: ['prod'] })

    await userEvent.click(screen.getByRole('button', { name: 'close' }))

    expect(onChange).toHaveBeenLastCalledWith(defaultValues)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should close and discard edits when pressing Escape in the drawer', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters config={config} defaultValues={defaultValues} labels={labels} onSubmit={onSubmit} onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Production' }))

    expect(onChange).toHaveBeenLastCalledWith({ ...defaultValues, env: ['prod'] })

    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    expect(onChange).toHaveBeenLastCalledWith(defaultValues)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should close and discard edits when clicking on the drawer backdrop', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters config={config} defaultValues={defaultValues} labels={labels} onSubmit={onSubmit} onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Production' }))

    expect(onChange).toHaveBeenLastCalledWith({ ...defaultValues, env: ['prod'] })

    await userEvent.click(screen.getByRole('dialog').parentElement!)

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    expect(onChange).toHaveBeenLastCalledWith(defaultValues)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should accept initial values different from default values', async () => {
    const onSubmit = vi.fn()
    const onChange = vi.fn()

    renderWithTheme(
      <Filters
        config={config}
        defaultValues={defaultValues}
        initialValues={{
          status: 'active',
          price: [100, 500],
        }}
        labels={labels}
        onSubmit={onSubmit}
        onChange={onChange}
      />,
    )

    await userEvent.click(screen.getByRole('combobox', { name: 'Environment' }))
    await userEvent.click(screen.getByRole('option', { name: 'Production' }))

    expect(onSubmit).toHaveBeenLastCalledWith({
      ...defaultValues,
      status: 'active',
      env: ['prod'],
      price: [100, 500],
    })
  })

  it('should display clear buttons in the drawer if the values are different from the default values', async () => {
    renderWithTheme(<Filters config={config} defaultValues={defaultValues} labels={labels} />)

    await userEvent.click(screen.getByRole('button', { name: 'All filters' }))

    const drawer = screen.getByRole('dialog')

    expect(drawer).toBeVisible()

    const clearAllButton = within(drawer).getByRole('button', { name: 'Clear all' })

    expect(clearAllButton).toBeDisabled()

    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('checkbox', { name: 'Production' }))

    expect(screen.getByRole('button', { name: 'Clear' })).toBeVisible()
    expect(clearAllButton).not.toBeDisabled()

    await userEvent.click(screen.getByRole('checkbox', { name: 'Production' }))

    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('should show the "see all" button when at least one filter of the config is not in the main row', () => {
    renderWithTheme(
      <Filters
        config={config.filter(item => ['Name', 'Price'].includes(item.label))}
        defaultValues={defaultValues}
        labels={labels}
        layout={{ mainFilters: ['name'] }}
      />,
    )

    expect(screen.getByLabelText('Name')).toBeVisible()
    expect(screen.queryByRole('slider', { name: 'Price' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'All filters' })).toBeVisible()
  })

  it('should hide the "see all" button when all filters are in main row', () => {
    renderWithTheme(
      <Filters
        config={config.filter(item => ['Name', 'Price'].includes(item.label))}
        defaultValues={defaultValues}
        labels={labels}
      />,
    )

    expect(screen.getByLabelText('Name')).toBeVisible()
    expect(screen.getByLabelText('Price')).toBeVisible()
    expect(screen.queryByRole('button', { name: 'All filters' })).not.toBeInTheDocument()
  })

  it('should accept custom filter components', () => {
    const CustomFilter = ({ config }: FilterComponentProps) => <button type="button">{config.label}</button>

    renderWithTheme(
      <Filters
        components={{ custom: CustomFilter }}
        config={[
          {
            name: 'custom',
            label: 'Custom component',
            type: 'custom',
          },
        ]}
        defaultValues={{ custom: '' }}
        labels={labels}
      />,
    )

    expect(screen.getByRole('button', { name: 'Custom component' })).toBeVisible()
  })

  it('should provide the context for access outside of the main components', async () => {
    const onSubmit = vi.fn()

    renderWithTheme(
      <FiltersProvider
        defaultValues={defaultValues}
        initialValues={{
          name: 'John',
          status: 'active',
        }}
        onSubmit={onSubmit}
      >
        {({ filters }) => (
          <>
            <FiltersMainRow config={config} labels={labels} />
            <Button
              onClick={() => {
                filters.reset()
                filters.submit(filters.defaultValues)
              }}
            >
              Reset from outside of the component
            </Button>
          </>
        )}
      </FiltersProvider>,
    )

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('John')

    await userEvent.click(screen.getByRole('button', { name: 'Reset from outside of the component' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith(defaultValues)
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('')
  })

  describe('select and multiselect display threshold', () => {
    const fiveOptions = Array.from({ length: 5 }, (_, i) => ({
      label: `Option ${i}`,
      value: `option-${i}`,
    }))

    const openDrawer = async () => {
      await userEvent.click(screen.getByRole('button', { name: 'All filters' }))
    }

    it('should render a select as a dropdown in the drawer when options reach the default threshold', async () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'select',
              name: 'status',
              label: 'Status',
              options: fiveOptions,
            },
          ]}
          defaultValues={{ status: '' }}
          labels={labels}
          layout={{ mainFilters: [] }}
        />,
      )

      await openDrawer()

      expect(screen.getByTestId('select-input-status')).toBeVisible()
      expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    })

    it('should render a multiselect as a dropdown in the drawer when options reach the default threshold', async () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'multiselect',
              name: 'env',
              label: 'Environment',
              options: fiveOptions,
            },
          ]}
          defaultValues={{ env: [] }}
          labels={labels}
          layout={{ mainFilters: [] }}
        />,
      )

      await openDrawer()

      expect(screen.getByTestId('select-input-env')).toBeVisible()
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    it('should render a select as a RadioGroup when below the configured displayThreshold', async () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'select',
              name: 'status',
              label: 'Status',
              displayThreshold: 10,
              options: fiveOptions,
            },
          ]}
          defaultValues={{ status: '' }}
          labels={labels}
          layout={{ mainFilters: [] }}
        />,
      )

      await openDrawer()

      expect(screen.queryByTestId('select-input-status')).not.toBeInTheDocument()
      expect(screen.getAllByRole('radio')).toHaveLength(fiveOptions.length)
    })

    it('should always render grouped options as a dropdown regardless of the threshold', async () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'multiselect',
              name: 'env',
              label: 'Environment',
              options: { group: fiveOptions },
            },
          ]}
          defaultValues={{ env: [] }}
          labels={labels}
          layout={{ mainFilters: [] }}
        />,
      )

      await openDrawer()

      expect(screen.getByTestId('select-input-env')).toBeVisible()
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    it('should keep the multiselect as a dropdown when a selectAll config is provided', async () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'multiselect',
              name: 'env',
              label: 'Environment',
              selectAll: { label: 'All Environments' },
              options: fiveOptions,
            },
          ]}
          defaultValues={{ env: [] }}
          labels={labels}
          layout={{ mainFilters: [] }}
        />,
      )

      await openDrawer()

      expect(screen.getByTestId('select-input-env')).toBeVisible()
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    it('should be possible to hide the "clear all" button (main row only)', () => {
      renderWithTheme(
        <Filters
          config={[
            {
              type: 'multiselect',
              name: 'env',
              label: 'Environment',
              selectAll: { label: 'All Environments' },
              options: fiveOptions,
            },
          ]}
          defaultValues={{ env: [] }}
          labels={labels}
          layout={{ hideClearAll: true }}
        />,
      )

      expect(screen.queryByRole('button', { name: 'Clear All' })).not.toBeInTheDocument()
    })
  })
})
