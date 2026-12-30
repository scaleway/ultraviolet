import { useEffect, useRef } from 'react'
import type { TooltipProps } from '.'
import { FOCUSABLE_ELEMENTS } from '../constants'
import type { useTooltip } from './useTooltip'
import { tooltipStyle } from './styles.css'

type TooltipChildrenProps = {
  tooltip: ReturnType<typeof useTooltip>
  tooltipId: string
  isTooltipVisible: boolean
} & Pick<TooltipProps, 'children' | 'tabIndex' | 'relation' | 'containerFullHeight' | 'containerFullWidth'>

// oxlint-disable-next-line typescript/promise-function-async
export const TooltipChildren = ({
  children,
  tooltip,
  tooltipId,
  tabIndex = 0,
  relation = 'description',
  isTooltipVisible,
  containerFullHeight,
  containerFullWidth,
}: TooltipChildrenProps) => {
  const eventHandlers = tooltip.getReferenceProps()

  const ariaAttributeName: string | null = {
    description: 'aria-describedby',
    label: 'aria-labelledby',
    none: null,
  }[relation]

  const ariaAttributeValue = isTooltipVisible ? tooltipId : null

  const tooltipWrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!tooltipWrapperRef.current) {
      return
    }

    const focusableChild = tooltipWrapperRef.current.querySelector<HTMLElement>(FOCUSABLE_ELEMENTS)
    const reference = focusableChild || tooltipWrapperRef.current

    tooltip.refs.setReference(reference)

    if (reference === tooltipWrapperRef.current && tooltipWrapperRef.current.tabIndex !== tabIndex) {
      tooltipWrapperRef.current.tabIndex = tabIndex
    }

    if (!ariaAttributeName) {
      return
    }

    const existingAriaValue = reference.getAttribute(ariaAttributeName)

    const clearAriaAttribute = () => {
      if (existingAriaValue) {
        reference.setAttribute(ariaAttributeName, existingAriaValue)
      } else {
        reference.removeAttribute(ariaAttributeName)
      }
    }

    if (ariaAttributeValue) {
      reference.setAttribute(ariaAttributeName, [existingAriaValue, ariaAttributeValue].join(' ').trim())
    } else {
      clearAriaAttribute()
    }

    return clearAriaAttribute
  }, [tooltip.refs, tabIndex, ariaAttributeName, ariaAttributeValue])

  if (typeof children === 'function') {
    return children({
      ...eventHandlers,
      ...(ariaAttributeName ? { [ariaAttributeName]: ariaAttributeValue } : {}),
      ref: node => {
        tooltip.refs.setReference(node)
      },
    })
  }

  return (
    <div
      ref={tooltipWrapperRef}
      className={tooltipStyle.childrenContainer({
        fullHeight: containerFullHeight,
        fullWidth: containerFullWidth,
      })}
      {...eventHandlers}
    >
      {children}
    </div>
  )
}
