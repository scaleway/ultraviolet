'use client'

import { cn } from '@ultraviolet/utils'
import { useCallback, useEffect, useId, useLayoutEffect, useRef } from 'react'
import type { ComponentProps, RefObject } from 'react'
import type { CommonProps } from '../../../types'
import { Separator } from '../../Layout/Separator'
import { Stack } from '../../Layout/Stack'
import { Text } from '../../Typography/Text'
import { Modal } from '../Modal'
import type { ModalProps } from '../Modal'
import type { ModalState } from '../Modal/types'
import { DrawerContent } from './DrawerContent'
import { drawerStyle } from './styles.css'
import type { SizeProp } from './styles.css'

type DrawerProps = CommonProps &
  Pick<
    ComponentProps<typeof Modal>,
    'ariaLabel' | 'children' | 'disclosure' | 'hideOnClickOutside' | 'hideOnEsc' | 'onClose' | 'open' | 'isClosable'
  > & {
    header?: ModalProps['children']
    size?: SizeProp
    /**
     * Fixed info at the bottom of the
     */
    footer?: ModalProps['children']
    separator?: boolean
    noPadding?: boolean
    push?: RefObject<HTMLDivElement | null> | 'body'
  }

export const BaseDrawer = ({
  size = 'medium',
  onClose,
  open = false,
  header,
  footer,
  disclosure,
  children,
  ariaLabel,
  className,
  'data-testid': dataTestId,
  hideOnClickOutside,
  hideOnEsc,
  id,
  isClosable,
  push,
  separator = true,
  noPadding = false,
  style,
}: DrawerProps) => {
  const modalRef = useRef<HTMLDialogElement>(null)
  const headingId = useId()

  const onOpenPush = useCallback(() => {
    const targetElement = push === 'body' ? document?.body : push?.current

    if (targetElement && push) {
      // intentional DOM side-effect on the consumer's pushed element
      // oxlint-disable-next-line react/immutability
      targetElement.dataset['drawer'] = size
      if (!targetElement.classList.contains(drawerStyle.contentToPushStyle)) {
        targetElement.classList.add(drawerStyle.contentToPushStyle)
      }
    }
  }, [size, push])

  const onClosePush = useCallback(() => {
    const targetElement = push === 'body' ? document?.body : push?.current

    if (targetElement && push) {
      // intentional DOM side-effect on the consumer's pushed element
      // oxlint-disable-next-line react/immutability
      targetElement.dataset['drawer'] = 'none'
      targetElement.classList.remove(drawerStyle.contentToPushStyle)
    }
  }, [push])

  // Add the push style when the drawer is open by default
  useEffect(() => {
    if (open) {
      onOpenPush()
    }
  }, [onOpenPush, open])

  const computeHeader = (modalProps: ModalState) => (
    <Text
      as="h2"
      className={drawerStyle.header}
      id={headingId}
      prominence="default"
      sentiment="neutral"
      variant="headingSmallStrong"
    >
      {typeof header === 'function' ? header(modalProps) : header}
    </Text>
  )

  useLayoutEffect(() => {
    const targetElement = push === 'body' ? document?.body : push?.current

    return () => {
      if (targetElement && push) {
        targetElement.classList.remove(drawerStyle.contentToPushStyle)
      }
    }
  }, [open, push, size])

  return (
    <Modal
      ariaLabel={ariaLabel}
      ariaLabelledBy={header ? headingId : undefined}
      backdropClassName="backdrop-drawer"
      className={cn(className, drawerStyle.drawer[size], drawerStyle.base, push ? drawerStyle.push : '')}
      data-size={size}
      data-testid={dataTestId}
      disclosure={disclosure}
      hideOnClickOutside={hideOnClickOutside ?? !push}
      hideOnEsc={hideOnEsc}
      id={id}
      isClosable={isClosable}
      isDrawer
      onBeforeClose={onClosePush}
      onClose={onClose}
      onOpen={onOpenPush}
      open={open}
      placement="right"
      preventBodyScroll={!push}
      ref={modalRef}
      size={size}
      style={style}
    >
      {modalProps => {
        const content = typeof children === 'function' ? children(modalProps) : children

        return (
          <Stack className={drawerStyle.contentWrapper} gap={2}>
            {computeHeader(modalProps)}
            {separator ? <Separator /> : null}
            <div className={drawerStyle.childrenWrapper}>
              {noPadding ? content : <DrawerContent>{content}</DrawerContent>}
            </div>
            {footer ? (
              <Stack className={drawerStyle.footer}>{typeof footer === 'function' ? footer(modalProps) : footer}</Stack>
            ) : null}
          </Stack>
        )
      }}
    </Modal>
  )
}

BaseDrawer.displayName = 'Drawer'

export const Drawer = Object.assign(BaseDrawer, {
  Content: DrawerContent,
})
