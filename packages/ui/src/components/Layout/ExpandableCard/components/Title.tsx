'use client'

import type { ComponentProps } from 'react'
import { useMemo } from 'react'
import { Text } from '../../../Typography/Text'
import type { ExpandableCardSize } from '../constants'

export type ExpandableCardTitleProps = {
  size?: ExpandableCardSize
  disabled?: boolean
} & Partial<Pick<ComponentProps<typeof Text>, 'as' | 'style'>> &
  Pick<ComponentProps<typeof Text>, 'children'>

export const ExpandableCardTitle = ({ as, size = 'medium', children, disabled, style }: ExpandableCardTitleProps) => {
  const textVariant = useMemo(() => {
    if (size === 'medium') {
      return 'bodyStrong'
    }
    if (size === 'large') {
      return 'headingSmallStrong'
    }
    return 'bodyStrong'
  }, [size])

  return (
    <Text as={as ?? 'h2'} disabled={disabled} sentiment="neutral" style={style} variant={textVariant}>
      {children}
    </Text>
  )
}

ExpandableCardTitle.displayName = 'ExpandableCard.Title'
