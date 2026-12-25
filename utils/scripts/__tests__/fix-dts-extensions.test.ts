import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { fixDtsExtensions } from '../fix-dts-extensions.ts'

describe('fixDtsExtensions', () => {
  it('rewrites extensionless relative specifiers in declaration files', () => {
    const root = mkdtempSync(join(tmpdir(), 'uv-dts-test-'))

    try {
      mkdirSync(join(root, 'components'), { recursive: true })
      mkdirSync(join(root, 'vanilla'), { recursive: true })

      writeFileSync(join(root, 'capitalize.d.ts'), 'export declare function capitalize(v: string): string;\n')
      writeFileSync(join(root, 'components', 'index.d.ts'), 'export declare const Button: () => null;\n')
      writeFileSync(join(root, 'vanilla', 'themes.css.d.ts'), 'export declare const theme: string;\n')
      writeFileSync(join(root, 'styles.css'), '.a {}\n')
      writeFileSync(
        join(root, 'index.d.ts'),
        [
          "import './styles.css';",
          "import type { Foo } from './capitalize';",
          "export { capitalize } from './capitalize';",
          "export * from './components';",
          "export { theme } from './vanilla/themes.css';",
          "export type Lazy = import('./capitalize').Foo;",
          "export { already } from './capitalize.js';",
          "export { ext } from 'react';",
          "export { missing } from './does-not-exist';",
        ].join('\n'),
      )
      writeFileSync(
        join(root, 'components', 'Button.d.ts'),
        "import { capitalize } from '..';\nexport { capitalize };\n",
      )

      const updated = fixDtsExtensions(root)
      assert.equal(updated, 2)

      const indexDts = readFileSync(join(root, 'index.d.ts'), 'utf8')
      assert.equal(
        indexDts,
        [
          "import './styles.css';",
          "import type { Foo } from './capitalize.js';",
          "export { capitalize } from './capitalize.js';",
          "export * from './components/index.js';",
          "export { theme } from './vanilla/themes.css.js';",
          "export type Lazy = import('./capitalize.js').Foo;",
          "export { already } from './capitalize.js';",
          "export { ext } from 'react';",
          "export { missing } from './does-not-exist';",
        ].join('\n'),
      )

      const buttonDts = readFileSync(join(root, 'components', 'Button.d.ts'), 'utf8')
      assert.equal(buttonDts, "import { capitalize } from '../index.js';\nexport { capitalize };\n")

      // Running a second time is a no-op
      assert.equal(fixDtsExtensions(root), 0)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('handles multiline imports and side-effect module imports', () => {
    const root = mkdtempSync(join(tmpdir(), 'uv-dts-multiline-'))

    try {
      writeFileSync(join(root, 'utils.d.ts'), 'export declare const a: number;\nexport declare const b: number;\n')
      writeFileSync(join(root, 'setup.d.ts'), 'export {};\n')
      writeFileSync(
        join(root, 'index.d.ts'),
        ["import './setup';", 'import {', '  a,', '  b,', "} from './utils';"].join('\n'),
      )

      assert.equal(fixDtsExtensions(root), 1)
      assert.equal(
        readFileSync(join(root, 'index.d.ts'), 'utf8'),
        ["import './setup.js';", 'import {', '  a,', '  b,', "} from './utils.js';"].join('\n'),
      )
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})
