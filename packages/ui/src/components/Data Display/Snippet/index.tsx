'use client'

import { ArrowDownIcon } from '@ultraviolet/icons/ArrowDownIcon'
import { theme } from '@ultraviolet/themes'
import { cn } from '@ultraviolet/utils'
import type { ComponentProps, ReactNode } from 'react'
import { useId, useReducer } from 'react'
import { hasHelperText } from '../../../helpers/hasHelperText'
import type { CommonProps } from '../../../types'
import { CopyButton } from '../../Action/CopyButton'
import { Expandable } from '../../Action/Expandable'
import { Stack } from '../../Layout/Stack'
import { Description } from '../../Typography/Description'
import { Label } from '../../Typography/Label'
import { Text } from '../../Typography/Text'
import { CodeContent } from './CodeContent'
import type { Prefixes } from './CodeContent'
import type { SnippetLanguage } from './highlight'
import { snippetStyle } from './styles.css'

const LINES_BREAK_REGEX = /\r\n|\r|\n/v

type SnippetProps = CommonProps & {
  children: string
  /**
   * prefix display an element at the beginning of the snippet that is not copiable or selectable.
   * For `lines` prefix it will display the line number.
   * For `command` prefix it will display a `$` sign.
   */
  prefix?: Prefixes
  showText?: string
  hideText?: string
  initiallyExpanded?: boolean
  rows?: number
  noExpandable?: boolean
  onCopy?: () => void
  helper?: ReactNode
  label?: string
  labelDescription?: ReactNode
  /**
   * Language name or alias (e.g. `typescript`, `tsx`, `bash`).
   * When omitted, no highlighter is loaded.
   */
  language?: SnippetLanguage
  'aria-describedby'?: string
} & Pick<ComponentProps<typeof CopyButton>, 'copyText' | 'copiedText'>

/**
 * Snippet component is used to display code snippets with the ability to copy the code.
 * It also has the ability to show/hide the code snippet if it has more than 4 lines.
 */
export const Snippet = ({
  children,
  copyText,
  copiedText,
  showText = 'Show',
  hideText = 'Hide',
  prefix,
  className,
  id,
  'data-testid': dataTestId,
  initiallyExpanded,
  rows = 4,
  noExpandable = false,
  onCopy,
  style,
  helper,
  label,
  labelDescription,
  language,
  'aria-describedby': ariaDescribedBy,
}: SnippetProps) => {
  const helperId = useId()

  const [showMore, setShowMore] = useReducer(value => !value, initiallyExpanded ?? false)
  const lines = children.split(LINES_BREAK_REGEX)

  const numberOfLines = lines.length
  const multiline = numberOfLines > 1
  const hasShowMoreButton = numberOfLines > rows && multiline && !noExpandable
  // Height of the expandable (when needed) = number of rows * height of a line + padding
  const minHeight = `calc(${rows} * ${theme.typography.code.lineHeight} + ${theme.space[4]})`

  const codeContent = (
    <CodeContent
      language={language}
      lines={lines}
      multiline={multiline}
      noExpandable={noExpandable}
      prefix={prefix}
      rows={rows}
    >
      {children}
    </CodeContent>
  )

  return (
    <Stack direction="column" gap={1} width="100%">
      {label ? <Label labelDescription={labelDescription}>{label}</Label> : null}
      <div
        className={cn(className, snippetStyle.container[multiline ? 'multiline' : 'oneLine'])}
        data-testid={dataTestId}
        id={id}
        style={style}
      >
        <Stack
          className={snippetStyle.stackStyle}
          aria-describedby={ariaDescribedBy || (hasHelperText(helper) ? helperId : undefined)}
        >
          {hasShowMoreButton ? (
            <Expandable minHeight={minHeight} opened={showMore}>
              {codeContent}
            </Expandable>
          ) : (
            codeContent
          )}
          <div className={snippetStyle.buttonContainer[multiline ? 'multiline' : 'oneLine']}>
            <CopyButton
              copiedText={copiedText}
              copyText={copyText}
              onCopy={onCopy}
              sentiment="neutral"
              value={children}
            />
          </div>
          {hasShowMoreButton ? (
            <div className={snippetStyle.showMoreContainer[showMore ? 'true' : 'false']}>
              <button
                aria-expanded={showMore}
                className={snippetStyle.showMoreButton}
                onClick={setShowMore}
                type="button"
              >
                <Text as="span" className={snippetStyle.centeredText} sentiment="neutral" variant="bodySmallStrong">
                  {showMore ? hideText : showText}
                  &nbsp;
                  <ArrowDownIcon className={snippetStyle.animatedArrowIcon[showMore ? 'true' : 'false']} />
                </Text>
              </button>
            </div>
          ) : null}
        </Stack>
      </div>
      <Description helper={helper} id={ariaDescribedBy ?? helperId} />
    </Stack>
  )
}

Snippet.displayName = 'Snippet'
