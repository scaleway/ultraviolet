import { screen } from '@testing-library/react'
import { expectNoViolations } from '@utils/test'
import { describe, expect, it } from 'vitest'
import { Description } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

describe('description - A11y', { tags: ['a11y'] }, () => {
  describe('axe checks', () => {
    it.for(THEMES)('should not have violations with helper text (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Description helper="Helper" id="id" />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with an error message (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Description error="Error" id="id" />, currentTheme)
      await expectNoViolations(container)
    })
  })

  describe('status messages (WCAG 4.1.3)', () => {
    it('does not announce static helper text as a live region', () => {
      renderWithTheme(<Description helper="Helper" id="id" />)

      expect(screen.getByText('Helper')).not.toHaveAttribute('role', 'status')
    })

    it('announces error messages as a live region', () => {
      renderWithTheme(<Description error="Error" id="id" />)

      expect(screen.getByText('Error')).toHaveAttribute('role', 'status')
    })

    it('announces success messages as a live region', () => {
      renderWithTheme(<Description success="Success" id="id" />)

      expect(screen.getByText('Success')).toHaveAttribute('role', 'status')
    })
  })
})
