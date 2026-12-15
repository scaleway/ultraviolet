'use client'

import type { ReferenceType } from '@floating-ui/react'
import { createContext, useContext } from 'react'
import type { RefObject } from 'react'

/**
 * A popup return path (`Menu`) provides this to the dialogs rendered inside it,
 * so a dialog opened from one of its items can restore focus to the popup
 * trigger and close the popup once the dialog has closed.
 */
export type DialogOriginContextValue = {
  /** Focusable element of the popup trigger. */
  triggerRef: RefObject<ReferenceType | null>
  /** Hide the popup without unmounting it while the dialog is open. */
  suspend: () => void
  /** Close the popup that owns the dialog once the dialog has closed. */
  release: () => void
}

export const DialogOriginContext = createContext<DialogOriginContextValue | null>(null)

export const useDialogOrigin = () => useContext(DialogOriginContext)

/**
 * Provided by a dialog around its disclosure, so that an element which also
 * closes a menu (e.g. a `Menu.Item`) leaves it open while the dialog is shown.
 */
export const DialogDisclosureContext = createContext(false)

export const useDialogDisclosure = () => useContext(DialogDisclosureContext)
