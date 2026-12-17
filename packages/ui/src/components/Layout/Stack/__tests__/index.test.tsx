import { describe, expect, it } from 'vitest'
import { Stack } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'

describe('stack', () => {
  it('should render correctly with default props', () => {
    const { asFragment } = renderWithTheme(
      <Stack>
        <div>first child</div>
        <div>second child</div>
        <div>third child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with row direction', () => {
    const { asFragment } = renderWithTheme(
      <Stack direction="row">
        <div>first child</div>
        <div>second child</div>
        <div>third child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with alignCenter', () => {
    const { asFragment } = renderWithTheme(
      <Stack alignItems="center" direction="row">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with wrap as boolean', () => {
    const { asFragment } = renderWithTheme(
      <Stack direction="row" wrap>
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with wrap as string', () => {
    const { asFragment } = renderWithTheme(
      <Stack direction="row" wrap="wrap-reverse">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with width 100%', () => {
    const { asFragment } = renderWithTheme(
      <Stack width="100%">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly max width 100%', () => {
    const { asFragment } = renderWithTheme(
      <Stack maxWidth="100%">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly min width 100%', () => {
    const { asFragment } = renderWithTheme(
      <Stack minWidth="100%">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with specific padding', () => {
    const { asFragment } = renderWithTheme(
      <Stack padding="10px">
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render correctly with responsive padding', () => {
    const { asFragment } = renderWithTheme(
      <Stack
        padding={{
          large: 3,
          medium: 2,
          small: 1,
        }}
      >
        <div>first child</div>
        <div>second child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should render different direction and gap on different viewport sizes', () => {
    const { asFragment } = renderWithTheme(
      <Stack
        direction={{
          large: 'row',
          medium: 'row',
          small: 'row',
          xlarge: 'row',
          xsmall: 'column',
          xxsmall: 'column',
        }}
        gap={{
          large: 5,
          medium: 4,
          small: 3,
          xlarge: 6,
          xsmall: 2,
          xxsmall: 1,
        }}
      >
        <div>first child</div>
        <div>second child</div>
        <div>third child</div>
      </Stack>,
    )

    expect(asFragment()).toMatchSnapshot()
  })
})
