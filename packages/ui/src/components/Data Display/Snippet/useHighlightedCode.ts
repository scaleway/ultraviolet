import { useEffect, useState } from 'react'
import type { ParsedLine } from 'sugar-high/core'
import { highlight } from './highlight'
import type { SnippetLanguage } from './highlight'

type Highlighted = {
  code: string
  language: string
  lines: readonly ParsedLine[]
}

/**
 * Parse `code` for `language`, loading the grammar lazily.
 * Returns null until the parse for the current code/language is ready.
 */
export const useHighlightedCode = (code: string, language?: SnippetLanguage) => {
  const [highlighted, setHighlighted] = useState<Highlighted | null>(null)

  useEffect(() => {
    let cancelled = false

    if (language) {
      highlight(code.replaceAll(/\r\n?/gv, '\n'), language)
        .then(result => {
          if (!cancelled) {
            setHighlighted(result ? { code, language, lines: result } : null)
          }
        })
        .catch(() => {
          if (!cancelled) {
            setHighlighted(null)
          }
        })
    }

    return () => {
      cancelled = true
    }
  }, [code, language])

  // Compare during render so a stale result is never painted over new code.
  return language && highlighted?.code === code && highlighted.language === language ? highlighted.lines : null
}
