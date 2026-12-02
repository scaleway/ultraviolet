import { describe, expect, it } from 'vitest'
import { highlight } from '../highlight'

const hasKeyword = (lines: Awaited<ReturnType<typeof highlight>>, value: string) =>
  lines?.[0].tokens.some(token => token.type === 'keyword' && token.value === value)

describe('snippet highlight', () => {
  it('highlights a canonical language', async () => {
    expect(hasKeyword(await highlight('const answer = 42', 'typescript'), 'const')).toBe(true)
  })

  it('resolves aliases', async () => {
    expect(hasKeyword(await highlight('const answer = 42', 'ts'), 'const')).toBe(true)
    expect(hasKeyword(await highlight('if true; then echo hi; fi', 'bash'), 'if')).toBe(true)
  })

  it('returns null for an unknown language', async () => {
    await expect(highlight('const answer = 42', 'not-a-language')).resolves.toBeNull()
  })
})
