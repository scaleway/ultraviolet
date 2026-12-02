'use client'

// oxlint-disable react/no-array-index-key - parsed line and token lists are static

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { Text } from '../../Typography/Text'
import type { SnippetLanguage } from './highlight'
import { useHighlightedCode } from './useHighlightedCode'
import { rowsVar, snippetStyle } from './styles.css'

export type Prefixes = 'lines' | 'command'

type CodeContentProps = {
  children: string
  prefix?: Prefixes
  multiline?: boolean
  showMore?: boolean
  hasShowMoreButton?: boolean
  lines: string[]
  language?: SnippetLanguage
  noExpandable: boolean
  rows: number
}

export const CodeContent = ({
  children,
  prefix,
  multiline,
  showMore,
  hasShowMoreButton,
  lines,
  language,
  noExpandable,
  rows,
}: CodeContentProps) => {
  const highlighted = useHighlightedCode(children, language)

  return (
    <Text
      as="pre"
      className={snippetStyle.pretext({
        noExpandable,
        showMore: hasShowMoreButton && !showMore,
      })}
      style={assignInlineVars({
        [rowsVar]: rows.toString(),
      })}
      variant="code"
      whiteSpace={multiline ? undefined : 'nowrap'}
    >
      {lines.map((line, index) => {
        const tokens = highlighted?.[index]?.tokens

        return (
          <span
            className={cn(snippetStyle.line({ multiline: !!multiline }), prefix ? snippetStyle.prefix[prefix] : '')}
            key={index}
          >
            {tokens
              ? tokens.map((token, tokenIndex) => (
                  <span className={cn(`sh__token--${token.type}`, snippetStyle.token[token.type])} key={tokenIndex}>
                    {token.value}
                  </span>
                ))
              : line}
          </span>
        )
      })}
    </Text>
  )
}
