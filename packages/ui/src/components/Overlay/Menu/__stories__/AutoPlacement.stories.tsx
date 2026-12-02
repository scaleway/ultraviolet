import type { StoryFn } from '@storybook/react-vite'
import { Menu } from '..'
import { Stack } from '../../../Layout/Stack'
import { DefaultDisclosure } from './Template.stories'

export const AutoPlacement: StoryFn<typeof Menu> = ({ ...props }) => (
  <Stack direction="row" justifyContent="space-evenly" style={{ width: '100%' }}>
    <Menu {...props} disclosure={DefaultDisclosure}>
      <Menu.Item borderless>Power on</Menu.Item>
      <Menu.Item borderless>Power off</Menu.Item>
    </Menu>
    <Menu {...props} disclosure={DefaultDisclosure}>
      <Menu.Item borderless>Power on</Menu.Item>
      <Menu.Item borderless>Power off</Menu.Item>
    </Menu>
  </Stack>
)

AutoPlacement.parameters = {
  docs: {
    description: {
      story:
        'When no `placement` is provided, the menu picks one automatically: `bottom-start` when its trigger is on the left half of the viewport, `bottom-end` when it is on the right half.',
    },
  },
}
