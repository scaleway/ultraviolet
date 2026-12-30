import type { Placement } from '@floating-ui/react'
import type { ButtonHTMLAttributes, ReactElement, ReactNode, RefAttributes } from 'react'
import type { CommonProps } from '../../../types'

type ChildMenuProps = {
  toggle: () => void
}

type DisclosureElement =
  | ((
      disclosure: DisclosureProps,
    ) => ReactElement<ButtonHTMLAttributes<HTMLButtonElement> & RefAttributes<HTMLButtonElement>>)
  | ReactElement<ButtonHTMLAttributes<HTMLButtonElement> & RefAttributes<HTMLButtonElement>>

export type DisclosureProps = { visible: boolean }

export type MenuProps = CommonProps & {
  /**
   * @deprecated the panel id is auto-generated.
   */
  ariaLabel?: string
  children?: ReactNode | (({ toggle }: ChildMenuProps) => ReactNode)
  disclosure: DisclosureElement
  hasArrow?: boolean
  visible?: boolean
  maxHeight?: string
  /**
   * By default, the portal target is children container or document.body if children is a function. You can override this
   * behavior by setting a portalTarget prop.
   */
  portalTarget?: HTMLElement
  /**
   * The behavior of the menu when it is opened. If set to `click`, the menu will open when the user clicks on the disclosure.
   * If set to `hover`, the menu will open when the user hovers over the disclosure.
   */
  triggerMethod?: 'click' | 'hover'
  /**
   * If set to true, the menu will be searchable. This will add a search input at the top of the menu.
   * This doesn't work when children is a function.
   */
  searchable?: boolean
  /**
   * @deprecated menu items always close the menu on click.
   */
  hideOnClickItem?: boolean
  footer?: ReactNode
  placement?: Placement
  /**
   * When set to true, the menu shrinks (height) to avoid overflow on the page
   * @deprecated popup position will flip to avoid overflow on the page, the prop is ignored
   */
  shrink?: boolean
  /**
   * @deprecated the popup is always rendered dynamically.
   * This property is ignored and will be removed in the next major release.
   */
  dynamicDomRendering?: boolean
  /**
   * @deprecated the alignment is now included in the placement prop.
   */
  align?: 'start' | 'center'
}
