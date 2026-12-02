import { Template } from './Template.stories'

export const SyntaxHighlighting = Template.bind({})

SyntaxHighlighting.args = {
  children: `import { Stack } from '@ultraviolet/ui'

export const Greeting = ({ name }) => (
  <Stack gap={1}>
    <h2>Hello {\`\${name}!\`}</h2> // Comment
  </Stack>
)`,
  language: 'tsx',
  prefix: 'lines',
  initiallyExpanded: true,
}
