'use client'

import { usePrefersReducedMotion } from '@ultraviolet/animations'
import { CloseIcon } from '@ultraviolet/icons/CloseIcon'
import { useEffect, useRef } from 'react'
import type { ComponentProps, CSSProperties } from 'react'
import type { Modal } from '.'
import { Button } from '../../Action/Button'
import { useDialogOrigin } from '../DialogOriginContext'
import { Dialog } from './components/Dialog'
import type { ModalPlacement, ModalSize } from './types'
import { useDelayUnmount } from './useDelayUnmount'
import { ANIMATION_DURATION_MS } from './constants.css'
import { modalStyle } from './styles.css'

type ModalContentProps = ComponentProps<typeof Modal> & {
  open: boolean
  placement: ModalPlacement
  finalSize: ModalSize
  finalId: string
  handleOpen: () => void
  handleToggle: () => void
  handleClose: () => void
  dataTestId?: string
  image?: string
  style?: CSSProperties
}

export const ModalContent = ({
  open,
  placement,
  finalSize,
  ariaLabel,
  accessibleLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  hideOnClickOutside,
  hideOnEsc,
  preventBodyScroll,
  handleClose,
  className,
  backdropClassName,
  dataTestId,
  isClosable,
  children,
  handleOpen,
  handleToggle,
  finalId,
  image,
  imageAlt,
  closeButtonSentiment,
  style,
  ref,
  isDrawer,
}: ModalContentProps) => {
  const prefersReducedMotion = usePrefersReducedMotion()
  const shouldRender = useDelayUnmount(open, prefersReducedMotion ? 0 : ANIMATION_DURATION_MS)
  const dialogOrigin = useDialogOrigin()

  // Once the dialog has fully closed, release the popup that kept it mounted.
  const wasOpen = useRef(false)
  const dialogOriginRef = useRef(dialogOrigin)
  useEffect(() => {
    dialogOriginRef.current = dialogOrigin
    if (!shouldRender && wasOpen.current) {
      dialogOrigin?.release()
    }
    wasOpen.current = Boolean(shouldRender)
  }, [shouldRender, dialogOrigin])

  // A dialog unmounted while shown (e.g. swapped for another element by its
  // own submit) never reaches the transition above, so the popup would stay
  // suspended: its trigger reads aria-expanded=false while the popup stays
  // open internally, swallowing the first reopen click. Release on unmount.
  useEffect(
    () => () => {
      if (wasOpen.current) {
        dialogOriginRef.current?.release()
      }
    },
    [],
  )

  if (!shouldRender) {
    return null
  }

  return (
    <Dialog
      ariaLabel={ariaLabel}
      accessibleLabel={accessibleLabel}
      ariaLabelledBy={ariaLabelledBy}
      ariaDescribedBy={ariaDescribedBy}
      backdropClassName={backdropClassName}
      className={className}
      data-testid={dataTestId}
      hideOnClickOutside={hideOnClickOutside}
      hideOnEsc={hideOnEsc}
      id={finalId}
      image={image}
      imageAlt={imageAlt}
      isDrawer={isDrawer}
      onClose={handleClose}
      open={open}
      placement={placement}
      preventBodyScroll={preventBodyScroll}
      ref={ref}
      size={finalSize}
      style={style}
    >
      {typeof children === 'function'
        ? children({
            close: handleClose,
            modalId: finalId,
            show: handleOpen,
            toggle: handleToggle,
            visible: open,
          })
        : children}

      {isClosable ? (
        <Button
          className={modalStyle.closeButton}
          accessibleLabel="close"
          data-testid={dataTestId ? `${dataTestId}-close-button` : undefined}
          onClick={handleClose}
          sentiment={closeButtonSentiment}
          size="small"
          variant="ghost"
        >
          <CloseIcon />
        </Button>
      ) : null}
    </Dialog>
  )
}
