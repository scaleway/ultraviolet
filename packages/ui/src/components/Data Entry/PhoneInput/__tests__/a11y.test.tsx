import { screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expectNoViolations } from '@utils/test'
import { describe, expect, it } from 'vitest'
import { PhoneInput } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

describe('phoneInput - A11y', { tags: ['a11y'] }, () => {
  describe('axe checks', () => {
    it.for(THEMES)('should not have violations with a label (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<PhoneInput label="Phone" name="phone" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with accessibleLabel (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<PhoneInput accessibleLabel="Phone number" name="phone" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with an error message (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <PhoneInput error="Invalid phone number" label="Phone" name="phone" />,
        currentTheme,
      )
      await expectNoViolations(container)
    })
  })

  describe('flag accessibility (WCAG 1.1.1)', () => {
    it('hides the flag emoji from assistive technology', () => {
      renderWithTheme(<PhoneInput defaultCountry="FR" label="Phone" name="phone" />)

      expect(screen.getByText('🇫🇷')).toHaveAttribute('aria-hidden', 'true')
    })

    it('provides the selected country name as a text alternative', () => {
      renderWithTheme(<PhoneInput defaultCountry="FR" label="Phone" name="phone" />)

      expect(screen.getByText('France')).toBeInTheDocument()
    })
  })

  describe('labelling (WCAG 2.4.6 / 4.1.2)', () => {
    it('uses the visible label as the accessible name', () => {
      renderWithTheme(<PhoneInput label="Phone" name="phone" />)

      expect(screen.getByRole('textbox', { name: 'Phone' })).toBeInTheDocument()
    })

    it('uses accessibleLabel as the accessible name when no label is provided', () => {
      renderWithTheme(<PhoneInput accessibleLabel="Phone number" name="phone" />)

      expect(screen.getByRole('textbox', { name: 'Phone number' })).toBeInTheDocument()
    })

    it('falls back to the deprecated aria-label when no accessibleLabel is provided', () => {
      renderWithTheme(<PhoneInput aria-label="Phone number" name="phone" />)

      expect(screen.getByRole('textbox', { name: 'Phone number' })).toBeInTheDocument()
    })
  })

  describe('input purpose (WCAG 1.3.5)', () => {
    it('supports the autoComplete prop so consumers can enable tel autofill', () => {
      renderWithTheme(<PhoneInput autoComplete="tel" label="Phone" name="phone" />)

      expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'tel')
    })
  })

  describe('tooltip description', () => {
    it('exposes tooltipDescription as the accessible description when hovered', async () => {
      renderWithTheme(<PhoneInput label="Phone" name="phone" tooltipDescription="Helpful text" />)

      const input = screen.getByRole('textbox', { name: 'Phone' })

      expect(input).not.toHaveAccessibleDescription()

      await userEvent.hover(input)
      await waitFor(() => expect(input).toHaveAccessibleDescription('Helpful text'))
    })
  })
})
