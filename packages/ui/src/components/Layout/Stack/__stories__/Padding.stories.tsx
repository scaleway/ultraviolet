import type { StoryFn } from '@storybook/react-vite'
import { theme } from '@ultraviolet/themes'
import { Stack } from '..'
import { cell, child } from './styles.css'

export const Padding: StoryFn = args => (
  <Stack gap={1}>
    <Stack className={cell}>
      <Stack {...args} padding="50px 0">
        <div className={child}>Padding-top and bottom: 50px</div>
      </Stack>
    </Stack>
    <Stack className={cell}>
      <Stack {...args} padding="0 50px">
        <div className={child}>Padding-left and right: 50px</div>
      </Stack>
    </Stack>
    <Stack className={cell}>
      <Stack {...args} padding="16px 32px 24px 8px">
        <div className={child}>Padding-left: 8px, padding-right: 32px, padding-top: 16px, padding-bottom: 24px</div>
      </Stack>
    </Stack>
    <Stack className={cell}>
      <Stack {...args} padding={theme.space[2]}>
        <div className={child}>
          Padding is an Ultraviolet token: <code> theme.space[2]</code>
        </div>
      </Stack>
    </Stack>
  </Stack>
)

Padding.parameters = {
  docs: {
    description: {
      story: 'You can use the prop `padding` to add a padding',
    },
  },
}
