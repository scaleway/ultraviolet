'use client'

import type { ReactNode } from 'react'
import { Stack } from '../../components/Layout/Stack'
import type { CommonProps } from '../../types'
import { DateComponent } from './components/Date'
import { Message } from './components/Message'
import { MessageInfos } from './components/MessageInfos'
import { MessageTag } from './components/MessageTag'

const Conversation = ({
  children,
  id,
  style,
  className,
  'data-testid': dataTestId,
}: CommonProps & { children: ReactNode }) => (
  <Stack id={id} style={style} className={className} data-testid={dataTestId}>
    {children}
  </Stack>
)

Conversation.displayName = 'Conversation'

Conversation.Date = DateComponent
Conversation.Message = Message
Conversation.MessageInfos = MessageInfos
Conversation.Tag = MessageTag

export { Conversation }
