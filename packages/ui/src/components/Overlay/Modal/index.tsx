'use client'

import { Fragment, useCallback, useContext, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactElement, ReactNode, RefObject } from 'react'
import { DialogOriginContext, useDialogOrigin } from '../DialogOriginContext'
import { Disclosure } from './components/Disclosure'
import { ModalContent } from './ModalContent'
import { ModalContext, ModalProvider } from './ModalProvider'
import type { ModalPlacement, ModalSize, ModalState } from './types'

export type ModalProps = {
  id?: string
  hideOnEsc?: boolean
  hideOnClickOutside?: boolean
  preventBodyScroll?: boolean
  /**
   * @deprecated use `accessibleLabel` instead.
   */
  ariaLabel?: string
  /** Accessible label visually hidden in the modal */
  accessibleLabel?: string
  /** Id of the element titling the modal. Takes precedence over `accessibleLabel`. */
  ariaLabelledBy?: string
  /** Id of the element describing the modal. */
  ariaDescribedBy?: string
  disclosure?: ReactElement | ((state: ModalState) => ReactElement)
  isClosable?: boolean
  /**
   * When using a background image, set the sentiment of the close button so that it has a good contrast with the image:
   * - 'neutral': default value for when there is no background image
   * - 'black': use on light images
   * - 'white': use on dark images
   * @default 'neutral'
   */
  closeButtonSentiment?: 'neutral' | 'black' | 'white'
  onClose?: () => void
  onOpen?: () => void
  onBeforeClose?: () => Promise<void> | void
  open?: boolean
  placement?: ModalPlacement
  size?: ModalSize
  children: ReactNode | ((args: ModalState) => ReactNode)
  className?: string
  'data-testid'?: string
  backdropClassName?: string
  /**
   * Add an image a the top of the modal.
   */
  image?: string
  /** Alternative text of the `image`. Defaults to `''` (decorative). */
  imageAlt?: string
  style?: CSSProperties
  ref?: RefObject<HTMLDialogElement | null>
  /** When set to true, the modal is not counted in the nested-modals count */
  isDrawer?: boolean
}
/**
 * Modal is a component that allows you to display content on top of other content.
 * It is often used to display a dialog with additional information or to ask for a confirmation.
 */
export const Modal = ({
  ariaLabel,
  accessibleLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  id,
  children,
  disclosure,
  hideOnClickOutside = true,
  hideOnEsc = true,
  isClosable = true,
  closeButtonSentiment = 'neutral',
  onClose,
  onBeforeClose,
  onOpen,
  open = false,
  placement = 'center',
  preventBodyScroll = true,
  size = 'small',
  className,
  'data-testid': dataTestId,
  backdropClassName,
  image,
  imageAlt,
  style,
  ref,
  isDrawer,
}: ModalProps) => {
  // Used for disclosure usage only
  const [visible, setVisible] = useState(false)
  const controlId = useId()
  const disclosureRef = useRef<HTMLDivElement>(null)
  const dialogOrigin = useDialogOrigin()
  const handleOpen = useCallback(() => {
    setVisible(true)
    onOpen?.()
  }, [onOpen])

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose()
    } else {
      const promise = onBeforeClose?.()
      if (promise && 'catch' in promise) {
        promise.catch(() => null)
      }
      setVisible(false)
    }
  }, [onBeforeClose, onClose])

  const handleToggle = useCallback(() => {
    disclosureRef.current?.focus()
    setVisible(current => !current)
  }, [])

  const finalId = id ?? controlId

  // using context we can check if the modal is being used inside another modal
  // the first modal to render will create the context, and the others will use it.
  const context = useContext(ModalContext)

  const Container = context ? Fragment : ModalProvider

  return (
    <>
      {disclosure ? (
        <Disclosure
          disclosure={disclosure}
          handleClose={handleClose}
          handleOpen={handleOpen}
          id={finalId}
          ref={disclosureRef}
          toggle={handleToggle}
          visible={visible}
        />
      ) : null}
      <Container>
        {/* Reset the DialogOriginContext in nested modals. */}
        <DialogOriginContext.Provider value={context ? null : dialogOrigin}>
          <ModalContent
            ariaLabel={ariaLabel}
            accessibleLabel={accessibleLabel}
            ariaLabelledBy={ariaLabelledBy}
            ariaDescribedBy={ariaDescribedBy}
            backdropClassName={backdropClassName}
            className={className}
            dataTestId={dataTestId}
            finalId={finalId}
            finalSize={size}
            handleClose={handleClose}
            handleOpen={handleOpen}
            handleToggle={handleToggle}
            hideOnClickOutside={hideOnClickOutside}
            hideOnEsc={hideOnEsc}
            image={image}
            imageAlt={imageAlt}
            closeButtonSentiment={closeButtonSentiment}
            isClosable={isClosable}
            isDrawer={isDrawer}
            open={visible || open}
            placement={placement}
            preventBodyScroll={preventBodyScroll}
            ref={ref}
            style={style}
          >
            {children}
          </ModalContent>
        </DialogOriginContext.Provider>
      </Container>
    </>
  )
}

Modal.displayName = 'Modal'
