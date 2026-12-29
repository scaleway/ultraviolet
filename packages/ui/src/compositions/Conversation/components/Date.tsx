import type { ReactNode } from 'react'
import { Text } from '../../../components/Typography/Text'
import type { CommonProps } from '../../../types'
import { conversationStyle } from '../styles.css'

export const DateComponent = ({ children, style }: CommonProps & { children: ReactNode }) => (
  <Text as="p" className={conversationStyle.styledText} prominence="weak" style={style} variant="bodySmall">
    {children}
  </Text>
)

DateComponent.displayName = 'Conversation.Date'
