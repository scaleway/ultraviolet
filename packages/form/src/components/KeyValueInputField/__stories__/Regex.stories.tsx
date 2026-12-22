import type { StoryFn } from '@storybook/react-vite'
import { Stack } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import { KeyValueInputField } from '..'
import { DEFAULT_REGEX } from '../../../mocks/mockErrors'
import { Submit } from '../../Submit'

export const Regex: StoryFn<ComponentProps<typeof KeyValueInputField>> = args => (
  <Stack gap={1}>
    <KeyValueInputField {...args} />
    <Submit>Submit</Submit>
  </Stack>
)

Regex.args = {
  addButton: {
    maxSizeReachedTooltip: 'This is a tooltip when the max size is reached',
    name: 'Add key-value',
    tooltip: 'This is a tooltip',
  },
  inputKey: {
    label: 'Key Label',
    required: false,
    regex: [DEFAULT_REGEX.alpha],
  },
  inputValue: {
    label: 'Value Label',
    regex: [DEFAULT_REGEX.alpha],
    required: true,
  },
  name: 'regex',
}
