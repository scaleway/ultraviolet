'use client'

import { cn } from '@ultraviolet/utils'
import { ToastContainer as BaseToastContainer, Slide } from 'react-toastify'
import type { ToastOptions } from 'react-toastify'
import type { CommonProps } from '../../../types'
import { notificationStyle } from './styles.css'

type NotificationContainerProps = CommonProps & {
  /**
   * Delay (in ms) before the notification autocloses. To disable autoclose, set to false
   */
  autoClose?: false | number
  /**
   * Whether to display the newest toast on top.
   * `Default: false`
   */
  newestOnTop?: boolean
  /**
   * Limit the number of toast displayed at the same time
   */
  limit?: number
  /**
   * Position on the notification container
   */
  position?: ToastOptions['position']
  /**
   * Give a personalized containerId in case there are multiple notifications with different styled to display
   */
  containerId?: string
}

export const NotificationContainer = ({
  newestOnTop,
  limit,
  autoClose = false,
  position = 'top-right',
  'data-testid': dataTestId,
  className,
  style,
  containerId = 'notification',
}: NotificationContainerProps) => (
  <BaseToastContainer
    autoClose={autoClose}
    className={cn(className, notificationStyle.notification)}
    containerId={containerId}
    data-testid={dataTestId}
    draggable={false}
    hideProgressBar
    icon={false}
    limit={limit}
    newestOnTop={newestOnTop}
    position={position}
    style={style}
    transition={Slide}
  />
)

NotificationContainer.displayName = 'NotificationContainer'
