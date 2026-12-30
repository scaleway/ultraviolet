import type { Decorator } from '@storybook/react-vite'
import type { ComponentProps } from 'react'
import { Link } from '..'
import { Stack } from '../../../Layout/Stack'

export const AccessibleLabel = (props: ComponentProps<typeof Link>) => (
  <Stack gap={2}>
    <Stack direction="row" gap={1}>
      I am the first element
      <Link {...props} accessibleLabel="Information about the first element">
        Learn more
      </Link>{' '}
    </Stack>
    <Stack direction="row" gap={1}>
      I am the second element
      <Link {...props} accessibleLabel="Information about the second element">
        Learn more
      </Link>{' '}
    </Stack>
  </Stack>
)

AccessibleLabel.parameters = {
  docs: {
    description: {
      story:
        'Use meaningful children as much possible and avoid repetitive or unclear labels ("More", "Link"). Associate any generic links with an `accessibleLabel` to ensure a clear understanding of the link destination.',
    },
  },
}

AccessibleLabel.args = {
  href: '#',
}

AccessibleLabel.decorators = [
  Story => (
    <Stack direction="row" alignItems="end" gap={2}>
      <Story />
    </Stack>
  ),
] as Decorator[]
