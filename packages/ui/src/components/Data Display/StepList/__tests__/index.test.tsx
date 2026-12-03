import { AlertCircleOutlineIcon } from '@ultraviolet/icons/AlertCircleOutlineIcon'
import { CheckIcon } from '@ultraviolet/icons/CheckIcon'
import { describe, expect, it } from 'vitest'
import { StepList } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'

describe('stepList', () => {
  it('renders correctly ', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent="1">Item 1</StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with bulletContent', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent={<AlertCircleOutlineIcon />}>Item 1</StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with bulletContent & sentiment', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent={<AlertCircleOutlineIcon />} sentiment="success">
          Item 1
        </StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with small size', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent="1" size="small">
          Item 1 small
        </StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with disabled state', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent="1" disabled>
          <div>Item 1 with disabled state</div>
        </StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with disabled state & bullet icon', () => {
    const { asFragment } = renderWithTheme(
      <StepList>
        <StepList.Item bulletContent={<CheckIcon />} disabled>
          <div>Item 1 with disabled state</div>
        </StepList.Item>
      </StepList>,
    )

    expect(asFragment()).toMatchSnapshot()
  })
})
