import { cn } from '@ultraviolet/utils'
import type { ReactNode } from 'react'
import type { CommonProps } from '../../../types'
import { conversationStyle } from '../styles.css'

type MessageProps = CommonProps & {
  children: ReactNode
  avatar: ReactNode
  align?: 'left' | 'right'
}

export const Message = ({ className, children, avatar, align = 'right', style }: MessageProps) => (
  <div className={cn(className, conversationStyle.container[align])} style={style}>
    <div className={conversationStyle.bubble}>
      <div className={conversationStyle.rawMessage[align]}>{children}</div>
    </div>
    <div className={conversationStyle.avatar}>{avatar}</div>
  </div>
)

Message.displayName = 'Conversation.Message'
