import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

// Private URL patterns live in a gitignored file: one raw regex per line, case-insensitive.
const PRIVATE_URLS_FILE = 'private-urls.txt'

// Detects `gh pr create` or `gh pr edit`
const GH_PR_CMD_REGEX = /\bgh\s+pr\s+(?:create|edit)\b/v

// Extracts the optional path passed to --body-file or -F
const BODY_FILE_REGEX = /(?:--body-file|-F)(?:=|\s+)(?:"(?<double>[^"]+)"|'(?<single>[^']+)'|(?<plain>\S+))/v

type ShellCreateBefore = {
  command: string
  cwd: string
}

// Minimal structural types: @opencode/plugin is not installed in this repo.
type PluginContext = {
  location: { directory: string }
  shell: {
    hook: (name: 'create.before', callback: (event: ShellCreateBefore) => void) => Promise<unknown>
  }
}

// Returns null when the denylist is missing or empty so callers can fail closed.
function readPrivateUrlPatterns(directory: string): RegExp[] | null {
  const filePath = path.join(directory, PRIVATE_URLS_FILE)
  if (!existsSync(filePath)) {
    return null
  }

  const patterns = readFileSync(filePath, 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line !== '' && !line.startsWith('#'))
    .map(line => new RegExp(line, 'iv'))

  return patterns.length > 0 ? patterns : null
}

function findBlockedUrl(text: string, patterns: RegExp[]): string | null {
  for (const pattern of patterns) {
    const match = text.match(pattern)
    if (match) {
      return match[0]
    }
  }
  return null
}

function readBodyFile(cwd: string, command: string): string {
  const fileMatch = BODY_FILE_REGEX.exec(command)
  const rawPath = fileMatch?.groups?.['double'] || fileMatch?.groups?.['single'] || fileMatch?.groups?.['plain']

  if (!rawPath || rawPath === '-') {
    return ''
  }

  const fullPath = path.isAbsolute(rawPath) ? rawPath : path.resolve(cwd, rawPath)
  return existsSync(fullPath) ? readFileSync(fullPath, 'utf8') : ''
}

export default {
  id: 'pr-guard',
  async setup(ctx: PluginContext) {
    const { directory } = ctx.location

    await ctx.shell.hook('create.before', event => {
      if (!GH_PR_CMD_REGEX.test(event.command)) {
        return
      }

      const patterns = readPrivateUrlPatterns(directory)
      if (!patterns) {
        throw new Error(
          `PR creation/edition blocked: ${PRIVATE_URLS_FILE} is missing or empty. Refusing to open a PR without a URL denylist.`,
        )
      }

      // The command carries --title and --body; add the body file content when used.
      const text = `${event.command}\n${readBodyFile(event.cwd, event.command)}`
      const match = findBlockedUrl(text, patterns)
      if (match) {
        throw new Error(`PR creation/edition blocked: sensitive URL found (${match}). Remove this URL before retrying.`)
      }
    })
  },
}
