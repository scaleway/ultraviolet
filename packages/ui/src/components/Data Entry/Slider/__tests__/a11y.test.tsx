import { fireEvent, screen } from '@testing-library/react'
import { expectNoViolations } from '@utils/test'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Slider } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'

const options = [
  { label: '1 Mb', value: 1 },
  { label: '10MB', value: 10 },
  { label: '100Mb', value: 100 },
]

describe('slider - A11y', { tags: ['a11y'] }, () => {
  beforeEach(() => {
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      value: 500,
    })
  })

  afterEach(() => {
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {})
  })

  describe('axe checks', () => {
    it.for(THEMES)('should not have violations with a visible label (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Slider label="Volume" name="volume" value={50} />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with an accessibleLabel (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Slider accessibleLabel="Volume" value={50} />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with a double slider (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Slider double label="Range" name="range" value={[10, 50]} />, currentTheme)
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with options (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <Slider label="Bandwidth" name="bandwidth" options={options} value={1} />,
        currentTheme,
      )
      await expectNoViolations(container)
    })

    it.for(THEMES)('should not have violations with the number input (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(<Slider input label="Volume" name="volume" value={50} />, currentTheme)
      await expectNoViolations(container)
    })
  })

  describe('labelling (WCAG 3.3.2 / 4.1.2)', () => {
    it('uses the visible label as the accessible name of a single slider', () => {
      renderWithTheme(<Slider label="Volume" name="volume" value={50} />)

      expect(screen.getByRole('slider')).toHaveAccessibleName('Volume')
    })

    it('uses accessibleLabel as the accessible name when there is no visible label', () => {
      renderWithTheme(<Slider accessibleLabel="Volume" value={50} />)

      expect(screen.getByRole('slider')).toHaveAccessibleName('Volume')
    })

    it('falls back to the deprecated aria-label prop', () => {
      renderWithTheme(<Slider aria-label="Volume" value={50} />)

      expect(screen.getByRole('slider')).toHaveAccessibleName('Volume')
    })

    it('prefers accessibleLabel over the deprecated aria-label prop', () => {
      renderWithTheme(<Slider accessibleLabel="Volume" aria-label="Legacy" value={50} />)

      expect(screen.getByRole('slider')).toHaveAccessibleName('Volume')
    })

    it('falls back to the name when no label or accessibleLabel is provided', () => {
      renderWithTheme(<Slider name="volume" value={50} />)

      expect(screen.getByRole('slider')).toHaveAccessibleName('volume')
    })

    it('prefers the visible label over accessibleLabel on a double slider', () => {
      renderWithTheme(<Slider double accessibleLabel="Level" label="Range" name="range" value={[10, 50]} />)

      const [minHandle, maxHandle] = screen.getAllByRole('slider')

      expect(minHandle).toHaveAccessibleName('Range, minimum')
      expect(maxHandle).toHaveAccessibleName('Range, maximum')
    })

    it('gives each handle of a double slider a distinct accessible name', () => {
      renderWithTheme(<Slider double label="Range" name="range" value={[10, 50]} />)

      const [minHandle, maxHandle] = screen.getAllByRole('slider')

      expect(minHandle).toHaveAccessibleName('Range, minimum')
      expect(maxHandle).toHaveAccessibleName('Range, maximum')
    })

    it('gives each handle of a double slider a unique id', () => {
      renderWithTheme(<Slider double label="Range" name="range" value={[10, 50]} />)

      const [minHandle, maxHandle] = screen.getAllByRole('slider')

      expect(minHandle).toHaveAttribute('id')
      expect(maxHandle).toHaveAttribute('id')
      expect(minHandle.getAttribute('id')).not.toBe(maxHandle.getAttribute('id'))
    })

    it('uses a descriptive name for the number input of a single slider', () => {
      renderWithTheme(<Slider input label="Volume" name="volume" value={50} />)

      expect(screen.getByRole('spinbutton')).toHaveAccessibleName('Volume value')
    })

    it('uses descriptive names for the number inputs of a double slider', () => {
      renderWithTheme(<Slider double input label="Volume" name="volume" value={[10, 50]} />)

      expect(screen.getAllByRole('spinbutton')[0]).toHaveAccessibleName('Volume, minimum')
      expect(screen.getAllByRole('spinbutton')[1]).toHaveAccessibleName('Volume, maximum')
    })
  })

  describe('option values (WCAG 4.1.2)', () => {
    it('exposes the option label as aria-valuetext on a single slider', () => {
      renderWithTheme(<Slider label="Bandwidth" name="bandwidth" options={options} value={1} />)

      expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '10MB')
    })

    it('exposes each option label as aria-valuetext on a double slider', () => {
      renderWithTheme(<Slider double label="Bandwidth" name="bandwidth" options={options} value={[0, 2]} />)

      const [minHandle, maxHandle] = screen.getAllByRole('slider')

      expect(minHandle).toHaveAttribute('aria-valuetext', '1 Mb')
      expect(maxHandle).toHaveAttribute('aria-valuetext', '100Mb')
    })

    it('exposes the option label instead of the value and unit', () => {
      renderWithTheme(<Slider label="Bandwidth" name="bandwidth" options={options} unit="Mb" value={1} />)

      expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '10MB')
    })
  })

  describe('range announcement (WCAG 4.1.2)', () => {
    it('announces the whole range when a handle changes', () => {
      renderWithTheme(<Slider double label="Range" name="range" value={[10, 50]} />)

      fireEvent.change(screen.getAllByRole('slider')[0], { target: { value: '20' } })

      expect(screen.getByRole('status')).toHaveTextContent('20 to 50')
    })

    it('announces the option labels when a unit is set', () => {
      renderWithTheme(<Slider double label="Bandwidth" name="bandwidth" options={options} unit="Mb" value={[0, 2]} />)

      const [minHandle, maxHandle] = screen.getAllByRole('slider')

      expect(minHandle).toHaveAttribute('aria-valuetext', '1 Mb')
      expect(maxHandle).toHaveAttribute('aria-valuetext', '100Mb')
      expect(screen.getByRole('status')).toHaveTextContent('1 Mb to 100Mb')
    })
  })

  describe('options markup (WCAG 1.3.1)', () => {
    it('does not render the tick labels inside a datalist', () => {
      const { container } = renderWithTheme(<Slider label="Bandwidth" name="bandwidth" options={options} value={1} />)

      expect(container.querySelector('datalist')).toBeNull()
    })
  })

  describe('invalid state (WCAG 3.3.1 / 4.1.2)', () => {
    it('marks a single slider as invalid and describes the error', () => {
      renderWithTheme(<Slider error="This field is required" label="Volume" name="volume" value={50} />)

      const slider = screen.getByRole('slider')

      expect(slider).toHaveAttribute('aria-invalid', 'true')
      expect(slider).toHaveAccessibleDescription('This field is required')
    })

    it('does not mark a single slider as invalid without an error', () => {
      renderWithTheme(<Slider label="Volume" name="volume" value={50} />)

      expect(screen.getByRole('slider')).not.toHaveAttribute('aria-invalid')
    })

    it('marks both handles of a double slider as invalid when error is set', () => {
      renderWithTheme(<Slider double error="Something occurred" label="Range" name="range" value={[10, 50]} />)

      const handles = screen.getAllByRole('slider')

      expect(handles).toHaveLength(2)

      for (const handle of handles) {
        expect(handle).toHaveAttribute('aria-invalid', 'true')
      }
    })

    it.for(THEMES)('should not have violations with an error (theme: %s)', async currentTheme => {
      const { container } = renderWithTheme(
        <Slider error="This field is required" label="Volume" name="volume" value={50} />,
        currentTheme,
      )
      await expectNoViolations(container)
    })
  })
})
