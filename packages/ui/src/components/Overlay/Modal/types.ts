import type { CSSProperties, ReactElement, ReactNode, RefObject } from 'react'
import type { CommonProps } from '../../../types'

export type ModalSize = 'large' | 'medium' | 'small' | 'xsmall' | 'xxsmall'

export type ModalPlacement =
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'center'
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'right'
  | 'left'

export type ModalState = {
  toggle: () => void
  visible: boolean
  modalId: string
  close: () => void
  show: () => void
}

export type DisclosureProps = {
  disclosure?: ReactElement | ((state: ModalState) => ReactElement)
  handleOpen: ModalState['show']
  handleClose: ModalState['close']
  visible: ModalState['visible']
  toggle: ModalState['toggle']
  id: string
  ref: RefObject<HTMLDivElement | null>
}

export type DialogProps = CommonProps & {
  /**
   * @deprecated use `accessibleLabel` instead.
   */
  ariaLabel?: string
  accessibleLabel?: string
  ariaLabelledBy?: string
  ariaDescribedBy?: string
  backdropClassName?: string
  backdropStyle?: CSSProperties
  id: string
  open: boolean
  size: ModalSize
  placement: ModalPlacement
  hideOnClickOutside?: boolean
  hideOnEsc?: boolean
  preventBodyScroll?: boolean
  onClose: () => void
  children: ReactNode
  image?: string
  imageAlt?: string
  ref?: RefObject<HTMLDialogElement | null>
  isDrawer?: boolean
}
