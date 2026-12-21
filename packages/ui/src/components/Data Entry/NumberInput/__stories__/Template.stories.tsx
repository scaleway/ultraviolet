import type { StoryFn } from '@storybook/react-vite'
import { useState } from 'react'
import { NumberInput } from '..'

export const Template: StoryFn<typeof NumberInput> = props => {
  const [value, setValue] = useState(props.value)

  return <NumberInput {...props} value={value} onChange={v => setValue(v)} />
}
