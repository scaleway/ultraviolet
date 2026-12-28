import { act, fireEvent, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SliderField, Submit } from '../..'
import { mockFormErrors, renderWithForm } from '../../../__tests__/helpers'

const options = [
  { label: '1Mb', value: 1 },
  { label: '3Mb', value: 3 },
  { label: '5Mb', value: 5 },
  { label: '10Mb', value: 10 },
  { label: '50Mb', value: 50 },
  { label: '100Mb', value: 100 },
  { label: '500Mb', value: 500 },
]

describe('sliderField', () => {
  it('should render correctly', () => {
    const { asFragment } = renderWithForm(<SliderField name="test" value={0} />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with possible values', () => {
    const { asFragment } = renderWithForm(<SliderField name="test" options={options} />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with possible values and double', () => {
    const { asFragment } = renderWithForm(<SliderField double name="test" options={options} />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly disabled', () => {
    const { asFragment } = renderWithForm(
      <SliderField accessibleLabel="Slider Input" disabled name="test" value={10} />,
    )
    const input = screen.getByRole('slider', { name: 'Slider Input' })

    expect(input).toBeDisabled()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should trigger events correctly', () => {
    const onFocus = vi.fn(() => {})
    const onBlur = vi.fn(() => {})

    const { asFragment } = renderWithForm(
      <SliderField input label="Test" max={10} min={0} name="test" onBlur={onBlur} onFocus={onFocus} required />,
    )
    const input = screen.getByRole('slider', { hidden: true })
    act(() => input.focus())

    expect(onFocus).toHaveBeenCalledTimes(1)

    act(() => input.blur())

    expect(onBlur).toHaveBeenCalledTimes(1)
    expect(asFragment()).toMatchSnapshot()
  })

  it('should work fine with form setValue', async () => {
    const onSubmit = vi.fn()
    const onBlur = vi.fn(() => {})
    const { resultForm } = renderWithForm(
      <>
        <SliderField input label="Test" max={10} min={0} name="test" onBlur={onBlur} required />
        <Submit>Submit</Submit>
      </>,
      {
        defaultValues: {
          test: 10,
        },
        mode: 'onChange',
      },
      {
        errors: mockFormErrors,
        onSubmit: value => {
          onSubmit(value)
        },
      },
    )

    const slider = screen.getByRole<HTMLInputElement>('slider')
    const submit = screen.getByText('Submit')

    expect(slider).toHaveValue('10')
    expect(resultForm.current.getValues('test')).toBe(10)

    await userEvent.click(submit)

    expect(onSubmit).toHaveBeenCalledWith({
      test: 10,
    })

    const input = screen.getByTestId<HTMLInputElement>('slider-input')
    await userEvent.type(input, '5')
    await userEvent.tab()

    expect(slider.value).toBe('10')
  })

  it('should work correctly with possibleValues', () => {
    const { resultForm } = renderWithForm(<SliderField label="Test" name="test" options={options} />, {
      mode: 'onChange',
    })

    const input = screen.getByRole('slider', { hidden: true })

    fireEvent.change(input, { target: { value: '2' } })

    expect(input).toHaveValue('2')
    expect(resultForm.current.getValues('test')).toBe(5)

    fireEvent.change(input, { target: { value: '5' } })

    expect(input).toHaveValue('5')
    expect(resultForm.current.getValues('test')).toBe(100)
  })

  it('should work correctly with possibleValues and double', () => {
    const { resultForm } = renderWithForm(<SliderField double label="Test" name="test" options={options} />, {
      mode: 'onChange',
    })

    const input1 = screen.getByRole('slider', { name: 'Test, minimum' })
    const input2 = screen.getByRole('slider', { name: 'Test, maximum' })

    fireEvent.change(input1, { target: { value: '2' } })

    expect(input1).toHaveValue('2')
    expect(resultForm.current.getValues('test')).toStrictEqual([5, 500])

    fireEvent.change(input2, { target: { value: '5' } })

    expect(input2).toHaveValue('5')
    expect(resultForm.current.getValues('test')).toStrictEqual([5, 100])
  })
})
