import type { ParsedLine, ParseOptions } from 'sugar-high/core'

const loaders = {
  javascript: async () => import('sugar-high/lang/javascript'),
  typescript: async () => import('sugar-high/lang/typescript'),
  css: async () => import('sugar-high/lang/css'),
  python: async () => import('sugar-high/lang/python'),
  c: async () => import('sugar-high/lang/c'),
  go: async () => import('sugar-high/lang/go'),
  glsl: async () => import('sugar-high/lang/glsl'),
  java: async () => import('sugar-high/lang/java'),
  rust: async () => import('sugar-high/lang/rust'),
  json: async () => import('sugar-high/lang/json'),
  diff: async () => import('sugar-high/lang/diff'),
  shell: async () => import('sugar-high/lang/shell'),
  cpp: async () => import('sugar-high/lang/cpp'),
  csharp: async () => import('sugar-high/lang/csharp'),
  sql: async () => import('sugar-high/lang/sql'),
  html: async () => import('sugar-high/lang/html'),
  vue: async () => import('sugar-high/lang/vue'),
  svelte: async () => import('sugar-high/lang/svelte'),
  yaml: async () => import('sugar-high/lang/yaml'),
  markdown: async () => import('sugar-high/lang/markdown'),
  plaintext: async () => import('sugar-high/lang/plaintext'),
  ruby: async () => import('sugar-high/lang/ruby'),
  kotlin: async () => import('sugar-high/lang/kotlin'),
  swift: async () => import('sugar-high/lang/swift'),
  php: async () => import('sugar-high/lang/php'),
  toml: async () => import('sugar-high/lang/toml'),
  powershell: async () => import('sugar-high/lang/powershell'),
  dockerfile: async () => import('sugar-high/lang/dockerfile'),
  graphql: async () => import('sugar-high/lang/graphql'),
  hcl: async () => import('sugar-high/lang/hcl'),
  zig: async () => import('sugar-high/lang/zig'),
  lua: async () => import('sugar-high/lang/lua'),
} satisfies Record<string, () => Promise<unknown>>

// Kept local so `sugar-high/lang` (which bundles every grammar) is never imported.
const aliases = {
  js: 'javascript',
  jsx: 'javascript',
  node: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  scss: 'css',
  py: 'python',
  python3: 'python',
  golang: 'go',
  vert: 'glsl',
  frag: 'glsl',
  geom: 'glsl',
  tesc: 'glsl',
  tese: 'glsl',
  comp: 'glsl',
  rs: 'rust',
  rb: 'ruby',
  kt: 'kotlin',
  ps1: 'powershell',
  txt: 'plaintext',
  jsonc: 'json',
  patch: 'diff',
  sh: 'shell',
  bash: 'shell',
  zsh: 'shell',
  'c++': 'cpp',
  cc: 'cpp',
  cxx: 'cpp',
  'c#': 'csharp',
  cs: 'csharp',
  dotnet: 'csharp',
  htm: 'html',
  xml: 'html',
  yml: 'yaml',
  md: 'markdown',
  mdx: 'markdown',
  text: 'plaintext',
  plain: 'plaintext',
  kts: 'kotlin',
  pwsh: 'powershell',
  docker: 'dockerfile',
  gql: 'graphql',
  terraform: 'hcl',
  tf: 'hcl',
} satisfies Record<string, keyof typeof loaders>

export type SnippetLanguage = keyof typeof loaders | keyof typeof aliases

const loaderByLanguage: Partial<Record<string, () => Promise<unknown>>> = loaders
const canonicalByAlias: Record<string, string> = aliases

/**
 * Highlight `code` with only the requested grammar loaded.
 * Returns null when the language is unknown, without loading `sugar-high`.
 */
export const highlight = async (code: string, language: string): Promise<readonly ParsedLine[] | null> => {
  const name = language.trim().toLowerCase().replace(/^\./v, '')
  const loader = loaderByLanguage[canonicalByAlias[name] ?? name]
  if (!loader) {
    return null
  }

  const [{ parse }, grammar] = await Promise.all([import('sugar-high/core'), loader()])
  // sugar-high's per-language modules use a slightly different internal option type.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return parse(code, grammar as ParseOptions).lines
}
