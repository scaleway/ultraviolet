'use client'

import { OpenInNewIcon } from '@ultraviolet/icons/OpenInNewIcon'
import { forwardRef } from 'react'
import type { AnchorHTMLAttributes, ElementType, ReactNode } from 'react'
import { Stack } from '../../components/Layout/Stack'
import { Text } from '../../components/Typography/Text'
import type { CommonProps } from '../../types'
import { contentCardGroupStyle } from './styles.css'

type CardProps = CommonProps & {
  title?: string
  titleAs?: ElementType
  subtitle?: string
  subtitleAs?: ElementType
  description?: string
  children?: ReactNode
  href: string
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target']
}

export const Card = forwardRef<HTMLAnchorElement, CardProps>(
  ({ title, titleAs, subtitle, subtitleAs, description, children, href, target = '_blank', style }, ref) => (
    <a className={contentCardGroupStyle.cardWrapper} href={href} ref={ref} style={style} target={target}>
      <Stack
        alignItems="center"
        className={contentCardGroupStyle.cardContentStack}
        direction="row"
        gap={2}
        justifyContent="space-between"
      >
        <Stack className={contentCardGroupStyle.customStack} gap="0.5">
          <div>
            {subtitle ? (
              <Text as={subtitleAs ?? 'h5'} oneLine prominence="weak" sentiment="neutral" variant="caption">
                {subtitle}
              </Text>
            ) : null}
            <Text as={titleAs ?? 'h3'} oneLine sentiment="neutral" variant="bodyStrong">
              {title}
            </Text>
          </div>
          {description ? (
            <Text as="p" oneLine sentiment="neutral" variant="bodySmall">
              {description}
            </Text>
          ) : null}
          {children}
        </Stack>
        <div className={contentCardGroupStyle.iconWrapper}>
          <OpenInNewIcon sentiment="neutral" />
        </div>
      </Stack>
    </a>
  ),
)

Card.displayName = 'ContentCardGroup.Card'
