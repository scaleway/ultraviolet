import type { ReactNode } from 'react'
import { Tag } from '../../../components/Badges/Tag'
import type { CommonProps } from '../../../types'
import { conversationStyle } from '../styles.css'

export const MessageTag = ({ children, style }: CommonProps & { children: ReactNode }) => (
  <Tag className={conversationStyle.tag} style={style}>
    {children}
  </Tag>
)

MessageTag.displayName = 'Conversation.Tag'
