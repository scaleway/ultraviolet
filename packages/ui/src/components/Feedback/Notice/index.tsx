'use client'

import { InformationOutlineIcon } from '@ultraviolet/icons/InformationOutlineIcon'
import { cn } from '@ultraviolet/utils'
import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { Text } from '../../Typography/Text'
import { noticeStyle } from './styles.css'

type NoticeProps = CommonProps & {
  children: ReactNode
}

/**
 * A Notice is used to display a short message to the user.
 */
export const Notice = ({ children, className, 'data-testid': dataTestId, id, style }: NoticeProps) => (
  <Text
    as="span"
    className={cn(className, noticeStyle.notice)}
    data-testid={dataTestId}
    id={id}
    prominence="weak"
    sentiment="neutral"
    style={style}
    variant="caption"
  >
    <InformationOutlineIcon prominence="weak" sentiment="neutral" size="small" />
    {children}
  </Text>
)

Notice.displayName = 'Notice'
