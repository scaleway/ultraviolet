'use client'

import { ArrowDownIcon } from '@ultraviolet/icons/ArrowDownIcon'
import { cn } from '@ultraviolet/utils'
import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, ComponentProps, ReactNode, Ref } from 'react'
import { Menu } from '../../Overlay/Menu'
import { tabsStyle } from './styles.css'

type TabMenuProps = {
  children: ReactNode
  disclosure: ReactNode
  visible?: ComponentProps<typeof Menu>['visible']
  /**
   * @deprecated the panel id is auto-generated.
   */
  id?: ComponentProps<typeof Menu>['id']
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-disabled'>

export const TabMenu = forwardRef(
  (
    { children, disclosure, visible, disabled, className, 'aria-selected': ariaSelected, ...props }: TabMenuProps,
    ref: Ref<HTMLButtonElement>,
  ) => (
    <div className={tabsStyle.menuWrapper}>
      <Menu
        disclosure={
          <button
            aria-disabled={disabled ?? 'false'}
            aria-haspopup="menu"
            aria-selected={ariaSelected}
            className={cn(className, tabsStyle.button)}
            disabled={disabled}
            role="tab"
            type="button"
            {...props}
          >
            {disclosure}
            <ArrowDownIcon className={tabsStyle.arrowIcon} />
          </button>
        }
        ref={ref}
        visible={visible}
      >
        {children}
      </Menu>
    </div>
  ),
)
