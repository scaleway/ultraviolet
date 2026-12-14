'use client'
import {
  autoUpdate,
  flip,
  FloatingNode,
  FloatingTree,
  offset,
  shift,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useFloatingTree,
  useInteractions,
  useTransitionStatus,
} from '@floating-ui/react'
import type { Middleware, OpenChangeReason, Placement, UseFloatingReturn } from '@floating-ui/react'
import { usePrefersReducedMotion } from '@ultraviolet/animations'
import { useCallback, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { isHeadlessTestEnvironment } from '../../../helpers/isHeadlessTestEnvironment'
import { DialogOriginContext } from '../DialogOriginContext'
import { PopupContext } from './context'
import type { PopupRole } from './context'
import { ANIMATION_DURATION } from './styles.css'

const DEFAULT_MIDDLEWARE = [offset(4), flip(), shift()]

const isInDialog = (element: EventTarget | null | undefined, floatingElement: HTMLElement | null | undefined) => {
  const dialog = element instanceof Element ? element.closest('dialog') : null
  return dialog?.open && !dialog.contains(floatingElement ?? null) ? dialog : null
}

const stopEscapePropagation = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.stopPropagation()
  }
}

type PopupRootProps = {
  children: ReactNode
  /**
   * Whether the popup is open (controlled). When set, trigger interactions
   * call `onOpenChange` but do not update the internal state.
   */
  visible?: boolean
  /**
   * Initial open state in uncontrolled mode.
   * @default false
   */
  defaultVisible?: boolean
  /**
   * Called whenever the open state changes (trigger interaction, Escape or
   * outside click).
   */
  onOpenChange?: (open: boolean) => void
}

/**
 * Owns the floating context, the controlled/uncontrolled open state and the
 * dismiss behavior (outside click + Escape). Renders no DOM element.
 */
const PopupRoot = ({ children, defaultVisible = false, onOpenChange, visible }: PopupRootProps) => {
  // Register the popup in the shared `FloatingTree` so that nested popups (see nested Menu) share the same tree,
  // in order for Floating UI to keep parent popups open while a nested popup is open or focused.
  const nodeId = useFloatingNodeId() ?? ''

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultVisible)
  // A dialog opened from inside the popup takes focus out of it. The popup must
  // stay mounted but hidden, otherwise the dialog it renders would be unmounted.
  // It also stays hidden while it exits after the dialog closes.
  const [suspended, setSuspended] = useState(false)
  const isControlled = visible !== undefined
  const open = isControlled ? visible : uncontrolledOpen

  // Clear the suspension when the popup is reopened from outside (controlled mode).
  // In uncontrolled mode `setOpen` already clears it.
  const [previousOpen, setPreviousOpen] = useState(open)
  if (open !== previousOpen) {
    setPreviousOpen(open)
    if (open) {
      setSuspended(false)
    }
  }

  const setOpen = useCallback(
    (next: boolean) => {
      if (next) {
        setSuspended(false)
      }
      if (!isControlled) {
        setUncontrolledOpen(next)
      }
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  // Keep `release` stable so the dialog origin context does not change identity
  // (and makes dialogs re-run their focus effect) when `onOpenChange` changes.
  const setOpenRef = useRef(setOpen)
  // oxlint-disable-next-line react/refs
  setOpenRef.current = setOpen

  const suspend = useCallback(() => setSuspended(true), [])
  const release = useCallback(() => setOpenRef.current(false), [])

  const floatingRef = useRef<UseFloatingReturn | null>(null)
  const handleOpenChange = useCallback(
    (shouldOpen: boolean, event?: Event, reason?: OpenChangeReason) => {
      const floatingElement = floatingRef.current?.refs.floating.current
      const referenceElement = floatingRef.current?.refs.domReference.current

      if (!shouldOpen && reason === 'focus-out') {
        const newlyFocusedElement = (event as FocusEvent | undefined)?.relatedTarget
        if (isInDialog(newlyFocusedElement, floatingElement)) {
          // A dialog opened from a button in the floating element (i.e. Menu.Item) owns focus:
          // hide the popup but keep it mounted so the dialog it renders stays alive.
          setSuspended(true)
          return
        }
      }

      if (!shouldOpen && reason === 'escape-key') {
        // let an open Modal inside the popup close on Escape without closing the popup
        if (isInDialog(document.activeElement, floatingElement)) {
          setSuspended(true)
          return
        }
        // Escape on an open Popup IN a Modal should not close the Modal
        document.addEventListener('keyup', stopEscapePropagation, { capture: true, once: true })

        // Floating UI skips its own `returnFocus` once focus left the popup (e.g. into a Modal it opened)
        // and never restores it afterwards. We restore focus ourselves.
        if (
          referenceElement instanceof HTMLElement &&
          (document.activeElement === document.body || floatingElement?.contains(document.activeElement))
        ) {
          referenceElement.focus()
        }
      }

      setOpen(shouldOpen)
    },
    [setOpen],
  )

  const [placement, setPlacement] = useState<Placement>('bottom')
  const [panelMiddleware, setPanelMiddleware] = useState<Middleware[]>([])
  const [role, setRole] = useState<PopupRole>('dialog')

  const middleware = useMemo(() => [...DEFAULT_MIDDLEWARE, ...panelMiddleware], [panelMiddleware])

  const floating = useFloating({
    nodeId,
    open,
    onOpenChange: handleOpenChange,
    placement,
    middleware,
    whileElementsMounted: autoUpdate,
  })

  // floatingRef allows to use handleOpenChange as a parameter of useFloating
  // while reading its output (floating.refs) in handleOpenChange
  // oxlint-disable-next-line react/refs
  floatingRef.current = floating

  // Escape is handled by Floating UI's useDismiss, which skips ancestors of an
  // open nested popup (only the innermost one closes) and stops the keydown from
  // reaching an enclosing Modal.
  // While a dialog owns the focus, it also owns Escape and outside clicks.
  const dismiss = useDismiss(floating.context, {
    enabled: !(open && suspended),
    capture: { escapeKey: true },
  })
  const { getFloatingProps } = useInteractions([dismiss])

  const prefersReducedMotion = usePrefersReducedMotion()

  const { isMounted, status } = useTransitionStatus(floating.context, {
    duration: isHeadlessTestEnvironment || prefersReducedMotion ? 0 : ANIMATION_DURATION,
  })

  const value = useMemo(
    () => ({
      ...floating,
      open,
      suspended,
      setOpen,
      suspend,
      release,
      id: nodeId,
      role,
      setRole,
      setPlacement,
      setPanelMiddleware,
      dismiss,
      getFloatingProps,
      isMounted,
      status,
    }),
    [
      floating,
      open,
      suspended,
      setOpen,
      suspend,
      release,
      nodeId,
      role,
      setRole,
      setPlacement,
      setPanelMiddleware,
      dismiss,
      getFloatingProps,
      isMounted,
      status,
    ],
  )

  const dialogOrigin = useMemo(
    () => ({ triggerRef: floating.refs.reference, suspend, release }),
    [floating.refs.reference, suspend, release],
  )

  return (
    <FloatingNode id={nodeId}>
      <PopupContext.Provider value={value}>
        <DialogOriginContext.Provider value={dialogOrigin}>{children}</DialogOriginContext.Provider>
      </PopupContext.Provider>
    </FloatingNode>
  )
}

export const Root = (props: PopupRootProps) => {
  const parentTree = useFloatingTree()
  if (parentTree) {
    return <PopupRoot {...props} />
  }

  return (
    <FloatingTree>
      <PopupRoot {...props} />
    </FloatingTree>
  )
}

Root.displayName = 'Popup.Root'
