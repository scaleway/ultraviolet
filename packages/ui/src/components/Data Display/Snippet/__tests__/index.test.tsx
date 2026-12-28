import { screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { InformationIcon } from '@ultraviolet/icons/InformationIcon'
import type { ParsedLine } from 'sugar-high/core'
import { describe, expect, it, vi } from 'vitest'
import { renderWithTheme, shouldMatchSnapshot } from '../../../../__tests__/helpers'
import { highlight } from '../highlight'
import { Snippet } from '../index'
import { snippetStyle } from '../styles.css'

type HighlightModule = { highlight: typeof highlight }

vi.mock(import('../highlight'), async importOriginal => {
  const actual = await importOriginal<HighlightModule>()
  return { ...actual, highlight: vi.fn(actual.highlight) }
})

const mockedHighlight = vi.mocked(highlight)

const deferred = <T,>() => {
  let resolve: (value: T) => void = () => undefined
  const promise = new Promise<T>(res => {
    resolve = res
  })
  return { promise, resolve }
}

const parsedLines = (value: string): ParsedLine[] => [
  { annotations: [], index: 0, tokens: [{ type: 'string', value }], value },
]

const TEST_VALUE_MULTILINE = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
`

const TEST_VALUE_SINGLELINE =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

describe('snippet', () => {
  it('renders correctly', () => shouldMatchSnapshot(<Snippet>{TEST_VALUE_SINGLELINE}</Snippet>))

  it('renders correctly in multiline', () => shouldMatchSnapshot(<Snippet>{TEST_VALUE_MULTILINE}</Snippet>))

  it('renders correctly in multiline with prefix lines number', () =>
    shouldMatchSnapshot(<Snippet prefix="lines">{TEST_VALUE_MULTILINE}</Snippet>))

  it('renders correctly in multiline with prefix command', () =>
    shouldMatchSnapshot(<Snippet prefix="command">{TEST_VALUE_MULTILINE}</Snippet>))

  it('renders correctly with single line with prefix command', () =>
    shouldMatchSnapshot(<Snippet prefix="command">{TEST_VALUE_SINGLELINE}</Snippet>))

  it('renders correctly with single line with prefix lines number', () =>
    shouldMatchSnapshot(<Snippet prefix="lines">{TEST_VALUE_SINGLELINE}</Snippet>))

  it('renders correctly with copyText', () =>
    shouldMatchSnapshot(<Snippet copyText="Test">{TEST_VALUE_SINGLELINE}</Snippet>))

  it('renders correctly with copiedText', () => {
    shouldMatchSnapshot(<Snippet copiedText="Test">{TEST_VALUE_SINGLELINE}</Snippet>)
  })

  it('renders correctly with hideText', () => {
    shouldMatchSnapshot(<Snippet hideText="Test">{TEST_VALUE_MULTILINE}</Snippet>)
  })

  it('renders correctly with showText', () => {
    const { asFragment } = renderWithTheme(<Snippet showText="Test">{TEST_VALUE_MULTILINE}</Snippet>)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with initiallyExpanded', () => {
    const { asFragment } = renderWithTheme(<Snippet initiallyExpanded>{TEST_VALUE_MULTILINE}</Snippet>)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should click on extend button to display full content on', async () => {
    const { asFragment } = renderWithTheme(<Snippet>{TEST_VALUE_MULTILINE}</Snippet>)

    await userEvent.click(screen.getByRole('button', { name: /Show.*/u }))

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with custom number of rows', () => {
    const { asFragment } = renderWithTheme(<Snippet rows={12}>{TEST_VALUE_MULTILINE}</Snippet>)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with noExpandable', () => {
    const { asFragment } = renderWithTheme(<Snippet noExpandable>{TEST_VALUE_MULTILINE}</Snippet>)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with label', () => shouldMatchSnapshot(<Snippet label="label">{TEST_VALUE_MULTILINE}</Snippet>))

  it('renders correctly with labelDescription', () =>
    shouldMatchSnapshot(
      <Snippet label="label" labelDescription={<InformationIcon size="small" />}>
        {TEST_VALUE_MULTILINE}
      </Snippet>,
    ))

  it('renders correctly with helper', () =>
    shouldMatchSnapshot(<Snippet helper="helper">{TEST_VALUE_MULTILINE}</Snippet>))

  describe('syntax highlighting', () => {
    it('renders highlighted tokens when a language is provided', async () => {
      const { container } = renderWithTheme(<Snippet language="typescript">const answer = 42</Snippet>)

      await waitFor(() => expect(container.querySelector('.sh__token--keyword')).toHaveTextContent('const'))

      expect(container.querySelector('.sh__token--class')).toHaveTextContent('42')
    })

    it('renders no tokens when no language is provided', () => {
      const { container } = renderWithTheme(<Snippet>const answer = 42</Snippet>)

      expect(container.querySelector('[class*="sh__token"]')).toBeNull()
    })

    it('keeps one highlighted line span per line with the prefix', async () => {
      const { container } = renderWithTheme(
        <Snippet language="shell" prefix="lines">
          {'echo one\necho two'}
        </Snippet>,
      )

      await waitFor(() => {
        const lineSpans = container.querySelectorAll('pre > span')

        expect(lineSpans).toHaveLength(2)
        expect(lineSpans[0]).toHaveTextContent('echo one')
        expect(lineSpans[1]).toHaveTextContent('echo two')

        for (const line of lineSpans) {
          expect(line.querySelector('[class*="sh__token"]')).not.toBeNull()
        }
      })

      for (const line of container.querySelectorAll('pre > span')) {
        expect(line.classList.contains(snippetStyle.prefix.lines)).toBe(true)
      }
    })

    it('renders markup characters as text, not HTML', async () => {
      const input = '<div class="x">&</div>'
      const { container } = renderWithTheme(<Snippet language="html">{input}</Snippet>)

      await waitFor(() => expect(container.querySelector('[class*="sh__token"]')).not.toBeNull())

      expect(container.querySelector('pre')?.textContent).toBe(input)
      expect(container.querySelector('pre div')).toBeNull()
    })

    it('does not duplicate text for CR-only line endings', async () => {
      const { container } = renderWithTheme(<Snippet language="shell">{'echo one\recho two'}</Snippet>)

      await waitFor(() => expect(container.querySelector('[class*="sh__token"]')).not.toBeNull())

      expect(container.querySelector('pre')?.textContent.match(/echo two/gv)).toHaveLength(1)
    })

    it('ignores a stale highlight result after the content changes', async () => {
      const first = deferred<readonly ParsedLine[] | null>()
      const second = deferred<readonly ParsedLine[] | null>()
      mockedHighlight.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise)

      const { container, rerender } = renderWithTheme(<Snippet language="typescript">const first = 1</Snippet>)
      rerender(<Snippet language="typescript">const second = 2</Snippet>)

      second.resolve(parsedLines('second'))
      await waitFor(() => expect(container.querySelector('.sh__token--string')).toHaveTextContent('second'))

      first.resolve(parsedLines('first'))
      await waitFor(() => expect(container.querySelector('pre')).toHaveTextContent('second'))

      expect(container.querySelector('pre')).not.toHaveTextContent('first')
    })
  })
})
