import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { OpenInNewIcon } from '@ultraviolet/icons/OpenInNewIcon'
import { expectNoViolations } from '@utils/test'
import { forwardRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Link } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

// Mock component simulating Next.js Link (must spread props and forward ref)
const MockNextLink = forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(
  ({ href, children, ...props }, ref) => (
    <a href={href} ref={ref} {...props}>
      {children}
    </a>
  ),
)
MockNextLink.displayName = 'MockNextLink'

describe('link - A11y', { tags: ['a11y'] }, () => {
  describe('axe checks', () => {
    it.for(THEMES)('should not have violations with default props (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Link href="/">Documentation</Link>, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with accessibleLabel (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <Link accessibleLabel="Read the docs" href="/">
          ?
        </Link>,
        currentTheme,
      )
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with target blank (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <Link href="https://scaleway.com" target="_blank">
          Scaleway
        </Link>,
        currentTheme,
      )
      await expectNoViolations(container)
    })
  })

  describe('labelling (WCAG 4.1.2 / RFC 6585)', () => {
    it('uses accessibleLabel as the accessible name', () => {
      renderWithTheme(
        <Link accessibleLabel="Read the docs" href="/">
          <OpenInNewIcon aria-hidden />
        </Link>,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Read the docs')
    })

    it('falls back the deprecated aria-label to accessibleLabel', () => {
      renderWithTheme(
        <Link aria-label="Read the docs" href="/">
          <OpenInNewIcon aria-hidden />
        </Link>,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Read the docs')
    })
  })

  describe('target blank announcement (WCAG 2.4.4 / G201)', () => {
    it('announces that the link opens in a new tab', () => {
      renderWithTheme(
        <Link href="https://scaleway.com" target="_blank">
          Scaleway
        </Link>,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Scaleway (Opens in a new tab)')
    })
  })

  describe('render prop (WCAG 4.1.2)', () => {
    it('forwards accessibility-related props to the render element', () => {
      const onClick = vi.fn()
      const onKeyDown = vi.fn()

      renderWithTheme(
        <Link
          aria-current="page"
          aria-keyshortcuts="Alt+Shift+L"
          data-testid="link"
          download="file.pdf"
          onClick={onClick}
          onKeyDown={onKeyDown}
          rel="noopener"
          render={<MockNextLink href="/about" />}
          target="_blank"
        >
          About
        </Link>,
      )

      const link = screen.getByTestId('link')
      expect(link).toHaveAttribute('aria-current', 'page')
      expect(link).toHaveAttribute('aria-keyshortcuts', 'Alt+Shift+L')
      expect(link).toHaveAttribute('download', 'file.pdf')
      expect(link).toHaveAttribute('rel', 'noopener')
      expect(link).toHaveAttribute('target', '_blank')
    })

    it('forwards accessibleLabel as the accessible name of the render element', () => {
      renderWithTheme(
        <Link accessibleLabel="Read the docs" render={<MockNextLink href="/about" />}>
          <OpenInNewIcon aria-hidden />
        </Link>,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Read the docs')
    })

    it('applies the automatic rel for target blank on render elements', () => {
      renderWithTheme(
        <Link render={<MockNextLink href="/about" />} target="_blank">
          About
        </Link>,
      )
      expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  describe('keyboard interaction (WCAG 2.1.1)', () => {
    it('keeps the link focusable and triggers onClick with Enter', async () => {
      const user = userEvent.setup()
      const onClick = vi.fn()

      renderWithTheme(
        <Link
          href="/"
          onClick={event => {
            event.preventDefault()
            onClick()
          }}
        >
          Documentation
        </Link>,
      )
      const link = screen.getByRole('link')

      await user.tab()
      expect(link).toHaveFocus()

      await user.keyboard('{Enter}')
      expect(onClick).toHaveBeenCalled()
    })
  })
})
