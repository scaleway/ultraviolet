'use client'

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { HTMLProps, ReactNode, RefObject } from 'react'
import { DialogOriginContext } from '../DialogOriginContext'
import { usePopupContext } from '../Popup/context'
import { menuStyle } from './styles.css'

type MenuContextProps = {
  isNested: boolean
  disclosureRef: RefObject<HTMLButtonElement | null>
  rootDisclosureRef: RefObject<HTMLButtonElement | null>
  menuRef: RefObject<HTMLDivElement | null>
  closeMenu: () => boolean
  closeMenuTree: () => void
  /** Hide this menu and every parent menu while a dialog opened from it is open. */
  suspend: () => void
  parentCloseMenu?: () => boolean
}

const MenuContext = createContext<MenuContextProps | undefined>(undefined)

export const useMenu = () => {
  const context = useContext(MenuContext)
  if (!context) {
    throw new Error('useMenu must be used in MenuProvider')
  }

  return context
}

type MenuProviderProps = {
  children: ReactNode
}

export const MenuProvider = ({ children }: MenuProviderProps) => {
  const { setOpen, suspend: suspendPopup } = usePopupContext()
  const disclosureRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const parentMenu = useContext(MenuContext)

  const [isNested, setIsNested] = useState(false)
  useLayoutEffect(() => {
    setIsNested(!!disclosureRef.current?.closest(`.${menuStyle.list}`))
  }, [])

  const rootDisclosureRef = parentMenu?.rootDisclosureRef ?? disclosureRef

  const parentSuspend = parentMenu?.suspend
  const suspend = useCallback(() => {
    suspendPopup()
    parentSuspend?.()
  }, [suspendPopup, parentSuspend])

  const closeMenu = useCallback(() => {
    setOpen(false)
    return true
  }, [setOpen])

  const parentCloseMenuTree = parentMenu?.closeMenuTree
  const closeMenuTree = useCallback(() => {
    closeMenu()
    if (isNested) {
      parentCloseMenuTree?.()
    }
  }, [closeMenu, isNested, parentCloseMenuTree])

  const values = useMemo(
    () => ({
      closeMenu,
      closeMenuTree,
      disclosureRef,
      isNested,
      menuRef,
      parentCloseMenu: parentMenu?.closeMenu,
      rootDisclosureRef,
      suspend,
    }),
    [closeMenu, closeMenuTree, isNested, parentMenu?.closeMenu, rootDisclosureRef, suspend],
  )

  const dialogOrigin = useMemo(
    () => ({ triggerRef: rootDisclosureRef, suspend, release: closeMenuTree }),
    [rootDisclosureRef, suspend, closeMenuTree],
  )

  return (
    <MenuContext.Provider value={values}>
      <DialogOriginContext.Provider value={dialogOrigin}>{children}</DialogOriginContext.Provider>
    </MenuContext.Provider>
  )
}
export const DisclosureContext = createContext(false)
export const useDisclosureContext = () => useContext(DisclosureContext)

/**
 * Props returned by Floating UI's `useListNavigation` for each item. Spread on
 * the focusable element of a `Menu.Item` so that list navigation follows the
 * focused item.
 */
export const ListNavigationContext = createContext<HTMLProps<HTMLElement> | undefined>(undefined)
export const useListNavigationProps = () => useContext(ListNavigationContext)
