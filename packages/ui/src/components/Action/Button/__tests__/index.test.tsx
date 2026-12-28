import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { PencilIcon } from '@ultraviolet/icons/PencilIcon'
import { PencilOutlineIcon } from '@ultraviolet/icons/PencilOutlineIcon'
import { forwardRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '..'
import { renderWithTheme, shouldMatchSnapshot } from '../../../../__tests__/helpers'
import { SENTIMENTS } from '../../../../theme'
import { SIZE_KEY } from '../constants'

const buttonSizes = SIZE_KEY
const buttonVariants = ['ghost', 'filled', 'outlined'] as const

const MockOnClick = () => {}
const EXTENDED_SENTIMENTS = [...SENTIMENTS, 'black', 'white'] as const
const variantSentimentCombinations = buttonVariants.flatMap(variant =>
  EXTENDED_SENTIMENTS.map(sentiment => [variant, sentiment] as const),
)

// Mock component simulating Next.js Link
const MockNextLink = forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(
  ({ href, children, ...props }, ref) => (
    <a href={href} ref={ref} {...props}>
      {children}
    </a>
  ),
)
MockNextLink.displayName = 'MockNextLink'

describe('button', () => {
  describe('variant-sentiment-disabled combination', () => {
    it.each(variantSentimentCombinations)('render %s&%s', async (variant, sentiment) => {
      const { asFragment } = renderWithTheme(
        <Button disabled onClick={MockOnClick} sentiment={sentiment} variant={variant}>
          Hello
        </Button>,
      )

      await userEvent.hover(screen.getByRole('button'))

      expect(asFragment).toMatchSnapshot()
    })

    it.each(variantSentimentCombinations)('render %s&%s disabled', (variant, sentiment) =>
      shouldMatchSnapshot(
        <Button disabled onClick={MockOnClick} sentiment={sentiment} variant={variant}>
          Hello
        </Button>,
      ),
    )
  })

  it.each(buttonSizes)(`render %s`, size =>
    shouldMatchSnapshot(
      <Button onClick={MockOnClick} size={size}>
        Hello
      </Button>,
    ),
  )

  it('work with onPointerDown and onKeyDown', async () => {
    const onPointerDown = vi.fn()
    const onKeyDown = vi.fn()
    const { asFragment } = renderWithTheme(
      <Button
        aria-describedby="test"
        aria-disabled={false}
        aria-pressed={false}
        aria-roledescription="button"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
      >
        Hello
      </Button>,
    )
    await userEvent.click(screen.getByRole('button'))

    expect(onPointerDown).toHaveBeenCalledTimes(1)

    await userEvent.keyboard('a')

    expect(onKeyDown).toHaveBeenCalledTimes(1)

    expect(asFragment).toMatchSnapshot()
  })

  it('render with icon', () =>
    shouldMatchSnapshot(
      <Button disabled onClick={MockOnClick}>
        <PencilIcon />
        Hello
      </Button>,
    ))

  it('render with icon on the right', () =>
    shouldMatchSnapshot(
      <Button disabled onClick={MockOnClick}>
        Hello
        <PencilIcon />
      </Button>,
    ))

  it('render with icon only', () =>
    shouldMatchSnapshot(
      <Button disabled onClick={MockOnClick}>
        <PencilOutlineIcon />
      </Button>,
    ))

  it('render with fullWidth', () =>
    shouldMatchSnapshot(
      <Button fullWidth onClick={MockOnClick}>
        Hello
      </Button>,
    ))

  it('render with isLoading without icon', () =>
    shouldMatchSnapshot(
      <Button isLoading onClick={MockOnClick}>
        Hello
      </Button>,
    ))

  it('render with isLoading with icon', () =>
    shouldMatchSnapshot(
      <Button isLoading onClick={MockOnClick}>
        <PencilIcon />
        Hello
      </Button>,
    ))

  it('render with isLoading with icon variant', () =>
    shouldMatchSnapshot(
      <Button onClick={MockOnClick}>
        <PencilOutlineIcon />
        Hello
      </Button>,
    ))

  it('render as an anchor with href prop', () =>
    shouldMatchSnapshot(
      <Button href="http://scaleway.com" onClick={MockOnClick}>
        Scaleway
      </Button>,
    ))

  it('render with a tooltip', () =>
    shouldMatchSnapshot(
      <Button onClick={MockOnClick} tooltip="Hello world !">
        Hello
      </Button>,
    ))

  describe('tooltipLabel and tooltipDescription', () => {
    it('renders tooltipLabel as the accessible name (label relation)', () => {
      renderWithTheme(<Button tooltipLabel="More info">Hello</Button>)

      const trigger = screen.getByRole('button', { name: 'More info' })

      expect(trigger).not.toHaveAccessibleDescription()
    })

    it('renders tooltipDescription as the accessible description (description relation)', async () => {
      renderWithTheme(<Button tooltipDescription="Helpful text">Hello</Button>)

      const trigger = screen.getByRole('button', { name: 'Hello' })

      expect(trigger).not.toHaveAccessibleDescription()

      await userEvent.hover(trigger)

      expect(trigger).toHaveAccessibleDescription('Helpful text')
      expect(trigger).toHaveAccessibleName('Hello')
    })

    it('uses tooltipLabel over tooltipDescription when both are set', () => {
      renderWithTheme(
        <Button tooltipDescription="ignored" tooltipLabel="the label">
          Hello
        </Button>,
      )

      const trigger = screen.getByRole('button', { name: 'the label' })

      expect(trigger).not.toHaveAccessibleDescription()
    })

    it('falls back deprecated `tooltip` prop to tooltipDescription (description relation)', async () => {
      renderWithTheme(<Button tooltip="legacy tooltip">Hello</Button>)

      const trigger = screen.getByRole('button', { name: 'Hello' })

      expect(trigger).not.toHaveAccessibleDescription()

      await userEvent.hover(trigger)

      expect(trigger).toHaveAccessibleDescription('legacy tooltip')
    })
  })

  describe('accessibleLabel', () => {
    it('renders an accessible name via VisuallyHidden', () => {
      renderWithTheme(
        <Button accessibleLabel="Edit item">
          <PencilOutlineIcon />
        </Button>,
      )

      const trigger = screen.getByRole('button', { name: 'Edit item' })

      expect(trigger).toBeInTheDocument()
      expect(screen.getByText('Edit item')).toBeVisuallyHidden()
    })

    it('falls back deprecated `aria-label` prop to accessibleLabel', () => {
      renderWithTheme(
        <Button aria-label="Delete">
          <PencilOutlineIcon />
        </Button>,
      )

      expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
    })

    it('uses accessibleLabel over aria-label when both are set', () => {
      renderWithTheme(
        <Button accessibleLabel="primary" aria-label="secondary">
          <PencilOutlineIcon />
        </Button>,
      )

      expect(screen.getByRole('button', { name: 'primary' })).toBeInTheDocument()
      expect(screen.queryByRole('button', { name: 'secondary' })).toBeNull()
    })
  })

  describe('render prop', () => {
    describe('element form', () => {
      it('render correctly with render prop', () =>
        shouldMatchSnapshot(<Button render={<MockNextLink href="/about" />}>About</Button>))

      it('render correctly with render prop and different variants', () =>
        shouldMatchSnapshot(
          <>
            <Button render={<MockNextLink href="/about" />} variant="filled">
              Filled
            </Button>
            <Button render={<MockNextLink href="/about" />} variant="outlined">
              Outlined
            </Button>
            <Button render={<MockNextLink href="/about" />} variant="ghost">
              Ghost
            </Button>
          </>,
        ))

      it('render correctly with render prop and different sentiments', () =>
        shouldMatchSnapshot(
          <>
            <Button render={<MockNextLink href="/about" />} sentiment="primary">
              Primary
            </Button>
            <Button render={<MockNextLink href="/about" />} sentiment="danger">
              Danger
            </Button>
            <Button render={<MockNextLink href="/about" />} sentiment="neutral">
              Neutral
            </Button>
          </>,
        ))

      it('render correctly with render prop and sizes', () =>
        shouldMatchSnapshot(
          <>
            <Button render={<MockNextLink href="/about" />} size="large">
              Large
            </Button>
            <Button render={<MockNextLink href="/about" />} size="medium">
              Medium
            </Button>
            <Button render={<MockNextLink href="/about" />} size="small">
              Small
            </Button>
          </>,
        ))

      it('merges className correctly with render prop', () => {
        renderWithTheme(
          <Button data-testid="button" render={<MockNextLink className="custom-class" href="/about" />}>
            About
          </Button>,
        )

        const button = screen.getByTestId('button')

        expect(button.className).toContain('custom-class')
      })

      it('forwards ref correctly with render prop', () => {
        const ref = vi.fn()
        renderWithTheme(
          <Button ref={ref} render={<MockNextLink href="/about" />}>
            About
          </Button>,
        )

        expect(ref).toHaveBeenCalled()
      })

      it('handles click events with render prop', async () => {
        const onClick = vi.fn()
        renderWithTheme(
          <Button
            data-testid="button"
            render={
              <a href="/about" onClick={onClick}>
                test
              </a>
            }
          >
            About
          </Button>,
        )

        await userEvent.click(screen.getByRole('link', { name: 'About' }))

        expect(onClick).toHaveBeenCalledTimes(1)
      })

      it('render correctly with render prop and fullWidth', () =>
        shouldMatchSnapshot(
          <Button fullWidth render={<MockNextLink href="/about" />}>
            About
          </Button>,
        ))
    })

    describe('function form', () => {
      it('render correctly with render function', () =>
        shouldMatchSnapshot(<Button render={props => <MockNextLink {...props} href="/about" />}>About</Button>))

      it('passes props to render function', async () => {
        renderWithTheme(
          <Button
            className="button-class"
            render={props => <MockNextLink {...props} data-testid="button" href="/about" />}
          >
            About
          </Button>,
        )

        const buttonLink = screen.getByRole('link', { name: 'About' })
        await userEvent.click(buttonLink)

        expect(buttonLink.className).toContain('button-class')
      })

      it('forwards ref correctly with render function', () => {
        const ref = vi.fn()
        renderWithTheme(
          <Button ref={ref} render={props => <MockNextLink {...props} href="/about" />}>
            About
          </Button>,
        )

        expect(ref).toHaveBeenCalled()
      })

      it('forwards onClick to render function elements', async () => {
        const onClick = vi.fn()
        renderWithTheme(
          <Button onClick={onClick} render={props => <MockNextLink {...props} data-testid="button" href="/about" />}>
            About
          </Button>,
        )

        const buttonLink = screen.getByRole('link', { name: 'About' })
        await userEvent.click(buttonLink)

        expect(onClick).toHaveBeenCalledTimes(1)
      })
    })
  })
})
