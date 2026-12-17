import { Template } from './Template.stories'

export const Playground = Template.bind({})

Playground.args = {
  disabled: false,
  label: 'Number Input',
  name: 'number-input',
  onChange: () => {},
  readOnly: false,
}
