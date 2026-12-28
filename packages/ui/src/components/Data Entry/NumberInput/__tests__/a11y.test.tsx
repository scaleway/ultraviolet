import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expectNoViolations } from '@utils/test'
import { describe, expect, it } from 'vitest'
import { NumberInput } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

describe('numberInput - A11y', { tags: ['a11y'] }, () => {
  it.for(THEMES)('should not have violations (theme: %s)', async currentTheme => {
    const { container } = renderWithTheme(<NumberInput label="Quantity" error="Invalid quantity" />, currentTheme)
    await expectNoViolations(container)
  })

  it('associates invalid state and helper text with the spinbutton', () => {
    renderWithTheme(<NumberInput label="Quantity" error="Invalid quantity" />)

    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Invalid quantity')
  })

  it('associates increment and decrement controls with the spinbutton', () => {
    renderWithTheme(<NumberInput id="quantity" label="Quantity" />)

    const input = screen.getByRole('spinbutton', { name: 'Quantity' })
    const minus = screen.getByRole('button', { name: 'Decrease Quantity' })
    const plus = screen.getByRole('button', { name: 'Increase Quantity' })

    expect(minus).toHaveAttribute('aria-controls', input.id)
    expect(plus).toHaveAttribute('aria-controls', input.id)
  })

  it('restores focus to the spinbutton after using a control', async () => {
    renderWithTheme(<NumberInput label="Quantity" onChange={() => {}} step={1} value={10} />)

    const input = screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Quantity' })
    await userEvent.click(screen.getByRole('button', { name: 'Increase Quantity' }))

    expect(input).toHaveFocus()
  })

  it('hides control icons and uses visible status icons for boolean states', () => {
    const { container } = renderWithTheme(<NumberInput label="Quantity" error success />)

    const icons = container.querySelectorAll('svg')

    expect(icons.length).toBeGreaterThan(0)

    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    }
  })
})
