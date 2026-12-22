import { defineMain } from '@storybook/react-vite/node'
import remarkGfm from 'remark-gfm'

const main = defineMain({
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    'storybook-addon-tag-badges',
  ],

  core: {
    builder: '@storybook/builder-vite',
    disableTelemetry: true,
  },

  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: {
        viteConfigPath: '.storybook/vite.config.ts',
      },
    },
  },
  stories: [
    '../packages/*/src/**/__stories__/index.stories.tsx',
    '../packages/*/src/**/__stories__/*.mdx',
    '../utils/stories/src/**/*.mdx',
    '../utils/stories/src/**/*.stories.tsx',
  ],
  storySorts: [
    {
      order: [
        'Get started',
        'Components state',
        'Testing',
        'Changelog',
        'Guidelines',
        'Customization',
        ['Understand Tokens'],
        ['Dark mode', 'Colors', 'Color Contrast', 'Typography', 'Shadows', 'Spaces and Radii'],
        'Tools',
        'State',
        'Guides',
        ['Components state', 'Properties'],
        'UI',
        'Compositions',
        'Icons',
        'Form',
        ['Introduction', 'Changelog', 'Components'],
        'Migrations',
      ],
    },
    { method: 'alphabetical' },
  ],
})

export default main
