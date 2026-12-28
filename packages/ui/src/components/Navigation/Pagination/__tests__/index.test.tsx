import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { MockResizeObserver } from '@utils/test'
import { forwardRef } from 'react'
import type { AnchorHTMLAttributes } from 'react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { Pagination } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'

describe('pagination', () => {
  beforeAll(() => {
    globalThis.ResizeObserver = MockResizeObserver
  })

  it('should render correctly', async () => {
    const mockOnClick = vi.fn()
    const { asFragment } = renderWithTheme(
      <Pagination onChange={mockOnClick} page={1} pageCount={5} pageTabCount={5} />,
    )
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly small', async () => {
    const mockOnClick = vi.fn()
    const { asFragment } = renderWithTheme(
      <Pagination onChange={mockOnClick} page={1} pageCount={5} pageTabCount={5} size="small" />,
    )
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with pageCount is 1', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={1} pageCount={1} />)
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).not.toHaveBeenCalled()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly component with pageTabCount', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={12} pageCount={16} />)
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly component with disabled', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination disabled onChange={mockOnClick} page={5} pageCount={10} />)
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).not.toHaveBeenCalled()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with page < 1', () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={0} pageCount={2} />)

    expect(mockOnClick).toHaveBeenCalledTimes(1)
    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with page > pageCount', () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={3} pageCount={2} />)

    expect(mockOnClick).toHaveBeenCalledTimes(1)
    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with pageClick', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={2} pageCount={10} />)
    const nextButton = screen.getByRole('button', { name: 'Next' })
    const backButton = screen.getByRole('button', { name: 'Back' })
    await userEvent.click(nextButton)
    await userEvent.click(backButton)

    expect(mockOnClick).toHaveBeenCalledTimes(2)

    const page3Button = screen.getByRole('button', { name: '3' })
    await userEvent.click(page3Button)
    await userEvent.click(page3Button)
    const page4Button = screen.getByRole('button', { name: '4' })
    await userEvent.click(page4Button)
    const page10Button = screen.getByRole('button', { name: '10' })
    await userEvent.click(page10Button)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with perPage - default values', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(
      <Pagination numberOfItems={100} onChange={mockOnClick} page={2} pageCount={10} perPage={10} />,
    )
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with perPage', async () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(
      <Pagination
        numberOfItems={30}
        numberOfItemsText="items"
        onChange={mockOnClick}
        page={2}
        pageCount={10}
        perPage={10}
        perPageText="test"
      />,
    )
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should work correctly with perPage', async () => {
    const mockOnClick = vi.fn()
    const mockOnClickPerPage = vi.fn()

    renderWithTheme(
      <Pagination
        numberOfItems={100}
        numberOfItemsText="items"
        onChange={mockOnClick}
        onChangePerPage={mockOnClickPerPage}
        page={2}
        pageCount={10}
        perPage={10}
        perPageText="test"
      />,
    )
    const nextButton = screen.getByRole('button', { name: 'Next' })
    await userEvent.click(nextButton)

    expect(mockOnClick).toHaveBeenCalledTimes(1)

    const selectInput = screen.getByTestId('select-input-select-items-per-page')
    await userEvent.click(selectInput)

    const elementsPerPage25 = screen.getByTestId('option-25')
    await userEvent.click(elementsPerPage25)

    expect(mockOnClickPerPage).toHaveBeenCalledTimes(1)
  })

  it('should render correctly with hideFirstPage', () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={6} pageCount={10} hideFirstPage />)

    const page5Button = screen.getByRole('button', { name: '5' })

    expect(page5Button).toBeVisible()

    expect(screen.queryByRole('button', { name: '1' })).not.toBeInTheDocument()

    const page10Button = screen.getByRole('button', { name: '10' })

    expect(page10Button).toBeVisible()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with hideLastPage', () => {
    const mockOnClick = vi.fn()

    const { asFragment } = renderWithTheme(<Pagination onChange={mockOnClick} page={6} pageCount={10} hideLastPage />)

    const page5Button = screen.getByRole('button', { name: '5' })

    expect(page5Button).toBeVisible()

    expect(screen.queryByRole('button', { name: '10' })).not.toBeInTheDocument()

    const page1Button = screen.getByRole('button', { name: '1' })

    expect(page1Button).toBeVisible()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render items as links with hrefBuilder', () => {
    const { asFragment } = renderWithTheme(
      <Pagination
        hrefBuilder={pageNumber => (pageNumber === 1 ? '/tutorials' : `/tutorials/${pageNumber}`)}
        page={2}
        pageCount={5}
      />,
    )

    // page numbers are links, the builder can handle edge cases such as the first page
    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/tutorials')
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('href', '/tutorials/2')
    expect(screen.getByRole('link', { name: '3' })).toHaveAttribute('href', '/tutorials/3')

    // the current page is marked for assistive technologies
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page')

    // previous and next arrows are links too
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/tutorials')
    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute('href', '/tutorials/3')

    expect(screen.queryAllByRole('button')).toHaveLength(0)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should keep boundary arrows disabled without href in link mode', () => {
    renderWithTheme(<Pagination hrefBuilder={pageNumber => `/pages/${pageNumber}`} page={1} pageCount={3} />)

    // there is no page 0 to link to, the previous arrow stays a disabled button
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()

    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute('href', '/pages/2')
  })

  it('should render a custom link element with renderLink', () => {
    const MockNextLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
      ({ href, children, ...props }, ref) => (
        <a data-custom-link="true" href={href} ref={ref} {...props}>
          {children}
        </a>
      ),
    )
    MockNextLink.displayName = 'MockNextLink'

    renderWithTheme(
      <Pagination
        hrefBuilder={pageNumber => `/tutorials/${pageNumber}`}
        page={2}
        pageCount={3}
        renderLink={(_pageNumber, props) => <MockNextLink {...props} />}
      />,
    )

    expect(screen.getByRole('link', { name: '3' })).toHaveAttribute('data-custom-link', 'true')
    expect(screen.getByRole('link', { name: '3' })).toHaveAttribute('href', '/tutorials/3')
    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute('href', '/tutorials/3')

    // Button styling and the current page marker are preserved on the custom element
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: '2' }).className).not.toBe('')
  })
})
