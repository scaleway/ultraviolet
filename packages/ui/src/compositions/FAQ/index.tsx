'use client'

import type { ReactNode } from 'react'
import { Bullet } from '../../components/Badges/Bullet'
import { Card } from '../../components/Layout/Card'
import { Stack } from '../../components/Layout/Stack'
import { Text } from '../../components/Typography/Text'
import type { CommonProps } from '../../types'
import { faqStyle } from './styles.css'

type FAQProps = CommonProps & {
  description: string
  productIcon?: ReactNode
  illustrationText?: number | string
  notes?: string
  title: string
}

export const FAQ = ({ productIcon, illustrationText, title, description, notes, style, id }: FAQProps) => (
  <Card className={faqStyle.faq} id={id} style={style}>
    <Stack direction="row" gap={2}>
      <div>
        {!productIcon && illustrationText ? <Bullet sentiment="primary">{illustrationText.toString()}</Bullet> : null}
        {productIcon ?? null}
      </div>
      <div>
        <Text as="p" prominence="strong" variant="bodyStronger">
          {title}
        </Text>
        <Text as="div" variant="bodySmall">
          {description}
          {notes ? (
            <Text as="small" italic variant="caption">
              {notes}
            </Text>
          ) : null}
        </Text>
      </div>
    </Stack>
  </Card>
)

FAQ.displayName = 'FAQ'
