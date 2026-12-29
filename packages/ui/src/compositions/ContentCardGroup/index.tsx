'use client'

import { Children, forwardRef } from 'react'
import type { ReactNode } from 'react'
import { Stack } from '../../components/Layout/Stack'
import type { CommonProps } from '../../types'
import { Card } from './Card'
import { SkeletonCard } from './SkeletonCard'
import { contentCardGroupStyle } from './styles.css'

type BaseContentCardGroupProps = CommonProps & {
  children: ReactNode
  loading?: boolean
}

const BaseContentCardGroup = forwardRef<HTMLDivElement, BaseContentCardGroupProps>(
  ({ children, loading, id, style }, ref) => (
    <Stack className={contentCardGroupStyle.groupCardWrapper} direction="column" id={id} ref={ref} style={style}>
      {loading ? Children.map(children, (_child, index) => <SkeletonCard key={index} />) : children}
    </Stack>
  ),
)

export const ContentCardGroup = Object.assign(BaseContentCardGroup, {
  Card,
})

ContentCardGroup.displayName = 'ContentCardGroup'
