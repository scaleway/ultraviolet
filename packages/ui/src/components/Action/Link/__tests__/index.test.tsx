import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { forwardRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Link } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'
import { PROMINENCES, SENTIMENTS } from '../constants'

// Mock component simulating Next.js Link
const MockNextLink = forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(
  ({ href, children, ...props }, ref) => (
    <a href={href} ref={ref} {...props}>
      {children}
    </a>
  ),
)
MockNextLink.displayName = 'MockNextLink'

describe('link', () => {
  it('render correctly with no sentiment', () => {
    const { asFragment } = renderWithTheme(<Link href="/">Hello</Link>)

    expect(asFragment()).toMatchSnapshot()
  })

  describe('sentiment', () => {
    it.each(SENTIMENTS.map(sentiment => [`render ${sentiment}`, sentiment]))('%s', (_, sentiment) => {
      const { asFragment } = renderWithTheme(
        <Link href="/" sentiment={sentiment}>
          Hello
        </Link>,
      )

      expect(asFragment()).toMatchSnapshot()
    })
  })

  describe('prominence', () => {
    it.each(PROMINENCES.map(prominence => [`render prominence ${prominence}`, prominence]))('%s', (_, prominence) => {
      const { asFragment } = renderWithTheme(
        <Link href="/" prominence={prominence}>
          Hello
        </Link>,
      )

      expect(asFragment()).toMatchSnapshot()
    })
  })

  it('render correctly with target blank', () => {
    const { asFragment } = renderWithTheme(
      <Link href="/" target="_blank">
        Hello
      </Link>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('render correctly prop primary', () => {
    const { asFragment } = renderWithTheme(
      <Link href="/" sentiment="primary">
        Hello
      </Link>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('render correctly with href props', () => {
    const { asFragment } = renderWithTheme(
      <>
        <Link href="/" iconPosition="left">
          Hello
        </Link>
        <Link href="/" iconPosition="right">
          Hello
        </Link>
        <Link href="/" iconPosition="right" target="_blank">
          Hello
        </Link>
        <Link href="/" iconPosition="left" target="_blank">
          Hello
        </Link>
      </>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('render correctly with bad sentiment', () => {
    const { asFragment } = renderWithTheme(
      // @ts-expect-error Use a wrong sentiment
      <Link href="/" sentiment="wrong">
        Hello
      </Link>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('render correctly with sizes', () => {
    const { asFragment } = renderWithTheme(
      <>
        <Link href="/" size="large">
          Hello
        </Link>
        ,
        <Link href="/" size="small">
          Hello
        </Link>
        ,
        <Link href="/" size="xsmall">
          Hello
        </Link>
      </>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('render correctly with oneLine', () => {
    const { asFragment } = renderWithTheme(
      <div style={{ marginBottom: 16, marginTop: 8, width: 200 }}>
        <Link href="/" oneLine>
          Hello this is a very long text that should be truncated
        </Link>
      </div>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  describe('render prop', () => {
    describe('element form', () => {
      it('render correctly with render prop', () => {
        const { asFragment } = renderWithTheme(
          <Link render={<MockNextLink href="/about" />} sentiment="primary">
            About
          </Link>,
        )

        expect(asFragment()).toMatchSnapshot()
      })

      it('render correctly with render prop and different sentiments', () => {
        const { asFragment } = renderWithTheme(
          <>
            <Link render={<MockNextLink href="/about" />} sentiment="primary">
              Primary
            </Link>
            <Link render={<MockNextLink href="/about" />} sentiment="info">
              Info
            </Link>
          </>,
        )

        expect(asFragment()).toMatchSnapshot()
      })

      it('render correctly with render prop and sizes', () => {
        const { asFragment } = renderWithTheme(
          <>
            <Link render={<MockNextLink href="/about" />} size="large">
              Large
            </Link>
            <Link render={<MockNextLink href="/about" />} size="small">
              Small
            </Link>
            <Link render={<MockNextLink href="/about" />} size="xsmall">
              XSmall
            </Link>
          </>,
        )

        expect(asFragment()).toMatchSnapshot()
      })

      it('merges className correctly with render prop', () => {
        renderWithTheme(
          <Link data-testid="link" render={<MockNextLink className="custom-class" href="/about" />} sentiment="primary">
            About
          </Link>,
        )

        const link = screen.getByTestId('link')

        expect(link.className).toContain('custom-class')
      })

      it('forwards ref correctly with render prop', () => {
        const ref = vi.fn()
        renderWithTheme(
          <Link ref={ref} render={<MockNextLink href="/about" />} sentiment="primary">
            About
          </Link>,
        )

        expect(ref).toHaveBeenCalled()
      })

      it('handles click events with render prop', async () => {
        const onClick = vi.fn()
        renderWithTheme(
          <Link
            data-testid="link"
            render={
              <a href="/about" onClick={onClick}>
                test
              </a>
            }
            sentiment="primary"
          >
            About
          </Link>,
        )

        await userEvent.click(screen.getByTestId('link'))

        expect(onClick).toHaveBeenCalledTimes(1)
      })
    })

    describe('function form', () => {
      it('render correctly with render function', () => {
        const { asFragment } = renderWithTheme(
          <Link render={props => <MockNextLink {...props} href="/about" />} sentiment="primary">
            About
          </Link>,
        )

        expect(asFragment()).toMatchSnapshot()
      })

      it('passes props to render function', () => {
        renderWithTheme(
          <Link
            className="link-class"
            render={props => <MockNextLink {...props} data-testid="link" href="/about" />}
            sentiment="primary"
          >
            About
          </Link>,
        )

        const link = screen.getByTestId('link')

        expect(link.className).toContain('link-class')
      })

      it('forwards ref correctly with render function', () => {
        const ref = vi.fn()
        renderWithTheme(
          <Link ref={ref} render={props => <MockNextLink {...props} href="/about" />} sentiment="primary">
            About
          </Link>,
        )

        expect(ref).toHaveBeenCalled()
      })
    })
  })
})
