import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

// Private URL patterns live in a gitignored file: one raw regex per line, case-insensitive.
const PRIVATE_URLS_FILE = 'private-urls.txt'

function readPrivateUrlPatterns(directory: string): RegExp[] {
  const filePath = path.join(directory, PRIVATE_URLS_FILE)
  if (!existsSync(filePath)) {
    return []
  }

  return readFileSync(filePath, 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line !== '' && !line.startsWith('#'))
    .map(line => new RegExp(line, 'iv'))
}

// Detects `gh pr create` or `gh pr edit`
const GH_PR_CMD_REGEX = /\bgh\s+pr\s+(?:create|edit)\b/v

// Extracts the optional path passed to --body-file or -F
const BODY_FILE_REGEX = /(?:--body-file|-F)(?:=|\s+)(?:"(?<double>[^"]+)"|'(?<single>[^']+)'|(?<plain>\S+))/v

function findBlockedUrl(text: string, patterns: RegExp[]): string | null {
  for (const pattern of patterns) {
    const match = text.match(pattern)
    if (match) {
      return match[0]
    }
  }
  return null
}

export const GhPrUrlGuardPlugin = ({ directory }: { directory: string }) => ({
  'tool.execute.before': (input: { tool: string }, output: { args?: { command?: string } }) => {
    if (input.tool !== 'bash') {
      return
    }

    const command = output.args?.command
    if (typeof command !== 'string' || !GH_PR_CMD_REGEX.test(command)) {
      return
    }

    const patterns = readPrivateUrlPatterns(directory)

    // 1. Check the command directly (e.g. --title, --body, heredoc)
    const matchInCmd = findBlockedUrl(command, patterns)
    if (matchInCmd) {
      throw new Error(
        `PR creation/edition blocked: sensitive URL found in the command (${matchInCmd}). Remove this URL before retrying.`,
      )
    }

    // 2. Check the file content if --body-file / -F is used
    const fileMatch = BODY_FILE_REGEX.exec(command)
    const rawPath = fileMatch?.groups?.['double'] || fileMatch?.groups?.['single'] || fileMatch?.groups?.['plain']

    if (rawPath && rawPath !== '-') {
      const fullPath = path.isAbsolute(rawPath) ? rawPath : path.resolve(directory, rawPath)
      if (existsSync(fullPath)) {
        const fileContent = readFileSync(fullPath, 'utf8')
        const matchInFile = findBlockedUrl(fileContent, patterns)
        if (matchInFile) {
          throw new Error(
            `PR creation/edition blocked: sensitive URL found in ${rawPath} (${matchInFile}). Remove this URL before retrying.`,
          )
        }
      }
    }
  },
})
