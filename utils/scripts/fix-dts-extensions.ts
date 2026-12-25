import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const EXPLICIT_EXT_RE = /\.(?:[cm]?js|json|d\.[cm]?ts)$/u
const RELATIVE_SPECIFIER_RE =
  /((?:\bfrom\s+)|(?:\bimport\s*\(\s*)|(?:(?:^|[\r\n;])\s*import\s+))(['"])(\.{1,2}(?:\/[^'"\r\n]*)?)\2/gu

const collectDtsFiles = (dir: string): string[] => {
  const results: string[] = []

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectDtsFiles(fullPath))
    } else if (entry.name.endsWith('.d.ts')) {
      results.push(fullPath)
    }
  }

  return results
}

export const resolveDtsSpecifier = (filePath: string, specifier: string): string => {
  if (EXPLICIT_EXT_RE.test(specifier)) {
    return specifier
  }

  const target = resolve(dirname(filePath), specifier)

  if (existsSync(`${target}.d.ts`)) {
    return `${specifier}.js`
  }

  if (existsSync(join(target, 'index.d.ts'))) {
    const prefix = specifier.endsWith('/') ? specifier : `${specifier}/`
    return `${prefix}index.js`
  }

  return specifier
}

export const rewriteDtsContent = (filePath: string, content: string): string =>
  content.replaceAll(
    RELATIVE_SPECIFIER_RE,
    (match, prefix: string, quote: string, specifier: string) => {
      const next = resolveDtsSpecifier(filePath, specifier)
      return next === specifier ? match : `${prefix}${quote}${next}${quote}`
    },
  )

export const fixDtsExtensions = (distDir: string): number => {
  let updated = 0

  for (const filePath of collectDtsFiles(distDir)) {
    const original = readFileSync(filePath, 'utf8')
    const rewritten = rewriteDtsContent(filePath, original)

    if (rewritten !== original) {
      writeFileSync(filePath, rewritten, 'utf8')
      updated += 1
    }
  }

  return updated
}

const isEntryPoint =
  typeof process.argv[1] === 'string' && import.meta.url === pathToFileURL(resolve(process.argv[1])).href

if (isEntryPoint) {
  const targetDir = resolve(process.argv[2] ?? 'dist')
  fixDtsExtensions(targetDir)
}
