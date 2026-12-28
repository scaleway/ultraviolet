import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expectNoViolations } from '@utils/test'
import { describe, expect, it } from 'vitest'
import { TextInput } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

describe('textInput - A11y', { tags: ['a11y'] }, () => {
  describe('axe checks', () => {
    it.for(THEMES)('should not have violations with a label (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <TextInput error="Invalid email" helper="This is a helper" label="Email" required type="email" />,
        currentTheme,
      )
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with accessibleLabel (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<TextInput accessibleLabel="Search" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with a password toggle (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<TextInput label="Password" type="password" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations when clearable (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<TextInput clearable defaultValue="value" label="Search" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations when loading (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<TextInput label="Search" loading />, currentTheme)
      await expectNoViolations(container)
    })
  })

  describe('password visibility toggle (WCAG 4.1.2)', () => {
    it('exposes the current visibility state with aria-pressed', async () => {
      const user = userEvent.setup()
      renderWithTheme(<TextInput label="Password" type="password" />)

      const toggle = screen.getByRole('button', { name: 'Show Password' })

      expect(toggle).toHaveAttribute('aria-pressed', 'false')

      await user.click(toggle)

      expect(screen.getByRole('button', { name: 'Hide Password' })).toHaveAttribute('aria-pressed', 'true')
    })

    it('has descriptive labels that reflect the action', () => {
      renderWithTheme(<TextInput label="Password" type="password" />)

      expect(screen.getByRole('button', { name: 'Show Password' })).toBeVisible()
    })
  })

  describe('clear button (WCAG 4.1.2)', () => {
    it('has a descriptive accessible name', () => {
      renderWithTheme(<TextInput clearable defaultValue="value" label="Search" />)

      expect(screen.getByRole('button', { name: 'Clear Search' })).toBeVisible()
    })
  })

  describe('labelling (WCAG 2.4.6 / 4.1.2 / RFC 6585)', () => {
    it('uses accessibleLabel as the accessible name when no label is provided', () => {
      renderWithTheme(<TextInput accessibleLabel="Search" />)

      expect(screen.getByRole('textbox')).toHaveAccessibleName('Search')
    })

    it('falls back the deprecated aria-label to accessibleLabel', () => {
      renderWithTheme(<TextInput aria-label="Search" />)

      expect(screen.getByRole('textbox')).toHaveAccessibleName('Search')
    })
  })

  describe('aria passthrough (combobox / autocomplete support)', () => {
    it('forwards aria-controls, aria-live, aria-atomic and role to the input when provided', () => {
      renderWithTheme(
        <TextInput
          label="Search"
          aria-controls="results"
          aria-live="polite"
          aria-atomic="true"
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role - testing role attribute
          role="searchbox"
        />,
      )

      const input = screen.getByRole('searchbox')

      expect(input).toHaveAttribute('aria-controls', 'results')
      expect(input).toHaveAttribute('aria-live', 'polite')
      expect(input).toHaveAttribute('aria-atomic', 'true')
      expect(input).toHaveAttribute('role', 'searchbox')
    })

    it('does not set aria-live, aria-atomic or role when not provided', () => {
      renderWithTheme(<TextInput label="Search" />)
      const input = screen.getByRole('textbox')

      expect(input).not.toHaveAttribute('aria-live')
      expect(input).not.toHaveAttribute('aria-atomic')
      expect(input).not.toHaveAttribute('role')
    })
  })

  describe('loading state (WCAG 4.1.3)', () => {
    it('marks the input as busy while loading', () => {
      renderWithTheme(<TextInput label="Search" loading />)

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-busy', 'true')
    })

    it('does not mark the input as busy when not loading', () => {
      renderWithTheme(<TextInput label="Search" />)

      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-busy')
    })
  })
})
