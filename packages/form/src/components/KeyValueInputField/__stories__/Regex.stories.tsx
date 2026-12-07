import type { StoryFn } from '@storybook/react-vite'
import { Stack } from '@ultraviolet/ui'
import type { ComponentProps } from 'react'
import { KeyValueInputField } from '..'
import { Submit } from '../../Submit'

export const Regex: StoryFn<ComponentProps<typeof KeyValueInputField>> = args => (
  <Stack gap={1}>
    <KeyValueInputField {...args} />
    <Submit>Submit</Submit>
  </Stack>
)

const alpha = /^[a-zA-Z]*$/u
const accessKeyRegex = /^SCW[A-Z0-9]{17}$/iu

Regex.args = {
  addButton: {
    maxSizeReachedTooltip: 'This is a tooltip when the max size is reached',
    name: 'Add key-value',
    tooltip: 'This is a tooltip',
  },
  inputKey: {
    label: 'key',
    regex: [[alpha]],
    required: true,
  },
  inputValue: {
    label: 'value',
    regex: [accessKeyRegex],
    required: false,
  },
  name: 'regex',
}
