import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { conversationStyle } from '../styles.css'

export const MessageInfos = ({
  children,
  align,
  style,
}: CommonProps & {
  children: ReactNode
  align: 'left' | 'right'
}) => (
  <div className={conversationStyle.infos[align]} style={style}>
    {children}
  </div>
)

MessageInfos.displayName = 'Conversation.MessageInfos'
