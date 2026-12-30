'use client'

import type { XOR } from '@scaleway/types'
import { ArrowLeftIcon } from '@ultraviolet/icons/ArrowLeftIcon'
import { ArrowRightIcon } from '@ultraviolet/icons/ArrowRightIcon'
import { OpenInNewIcon } from '@ultraviolet/icons/OpenInNewIcon'
import { cn, renderElement } from '@ultraviolet/utils'
import type { RenderProp } from '@ultraviolet/utils'
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import type {
  AnchorHTMLAttributes,
  CSSProperties,
  ForwardedRef,
  HTMLAttributeAnchorTarget,
  KeyboardEventHandler,
  MouseEventHandler,
  ReactNode,
} from 'react'
import recursivelyGetChildrenString from '../../../helpers/recursivelyGetChildrenString'
import { VisuallyHidden } from '../../Other/VisuallyHidden'
import { Tooltip } from '../../Overlay/Tooltip'
import type { LinkProminence, LinkSentiment, LinkSize } from './constants'
import { linkStyle } from './styles.css'

type LinkProps = {
  children: ReactNode
  target?: HTMLAttributeAnchorTarget
  download?: string | boolean
  /**
   * @default "info" if target="_blank", "primary" otherwise.
   */
  sentiment?: LinkSentiment
  prominence?: LinkProminence
  size?: LinkSize
  iconPosition?: 'left' | 'right'
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel']
  className?: string
  // For react router shouldn't be used directly
  onClick?: MouseEventHandler<HTMLAnchorElement>
  onKeyDown?: KeyboardEventHandler<HTMLAnchorElement>
  /**
   * @deprecated use prop `accessibleLabel` instead
   */
  'aria-label'?: string
  accessibleLabel?: string
  'aria-current'?: AnchorHTMLAttributes<HTMLAnchorElement>['aria-current']
  'aria-keyshortcuts'?: string
  oneLine?: boolean
  'data-testid'?: string
  /**
   * @deprecated the "variant" property has been removed and has no effect.
   */
  variant?: 'inline' | 'standalone'
  style?: CSSProperties
} & XOR<
  [
    {
      href?: string
    },
    {
      /**
       * Custom element or render function to use instead of the default anchor.
       *
       * Element form (props auto-merged):
       * ```tsx
       * <Link render={<NextLink href="/about" />}>About</Link>
       * ```
       *
       * Function form (you control prop merging):
       * ```tsx
       * <Link render={(props) => <NextLink {...props} href="/about" />}>About</Link>
       * ```
       */
      render: RenderProp
    },
  ]
>

const ICON_SIZE = 'small'

/**
 * Link is a component used to navigate between pages or to external websites.
 * Use `render` prop to render a custom element (e.g., Next.js Link) while preserving Link's styling.
 */
export const Link = forwardRef(
  (
    {
      children,
      href,
      target,
      download,
      sentiment = target === '_blank' ? 'info' : 'primary',
      prominence,
      size = 'large',
      iconPosition,
      rel,
      className,
      onClick,
      onKeyDown,
      'aria-label': ariaLabel,
      accessibleLabel,
      'aria-current': ariaCurrent,
      'aria-keyshortcuts': ariaKeyshortcuts,
      oneLine = false,
      'data-testid': dataTestId,
      style,
      render,
    }: LinkProps,
    ref: ForwardedRef<HTMLAnchorElement>,
  ) => {
    const isBlank = target === '_blank'
    const [isTruncated, setIsTruncated] = useState(false)

    const elementRef = useRef<HTMLAnchorElement>(null)
    useImperativeHandle(ref, () => elementRef.current!)

    const finalStringChildren = recursivelyGetChildrenString(children)

    useEffect(() => {
      if (oneLine && elementRef?.current) {
        const { offsetWidth, scrollWidth } = elementRef.current
        setIsTruncated(offsetWidth < scrollWidth)
      }
    }, [oneLine, ref, elementRef])

    const computedClassName = cn(
      className,
      linkStyle.link({
        oneLine,
        prominence,
        sentiment,
        size,
      }),
      linkStyle.defaultLink,
    )

    const content = (
      <>
        {!isBlank && iconPosition === 'left' ? <ArrowLeftIcon className={linkStyle.iconLeft} size={ICON_SIZE} /> : null}

        {children}
        {accessibleLabel || ariaLabel ? <VisuallyHidden>{accessibleLabel ?? ariaLabel}</VisuallyHidden> : null}

        {isBlank ? (
          <>
            <OpenInNewIcon className={cn(linkStyle.iconRight)} size={ICON_SIZE} />
            <VisuallyHidden>(Opens in a new tab)</VisuallyHidden>
          </>
        ) : null}

        {!isBlank && iconPosition === 'right' ? (
          <ArrowRightIcon className={linkStyle.iconRight} size={ICON_SIZE} />
        ) : null}
      </>
    )

    const commonProps = {
      'aria-current': ariaCurrent,
      'aria-keyshortcuts': ariaKeyshortcuts,
      className: computedClassName,
      'data-testid': dataTestId,
      download,
      onClick,
      onKeyDown,
      rel: rel ?? (isBlank ? 'noopener noreferrer' : undefined),
      style,
      target,
    }

    if (render) {
      return (
        <Tooltip relation="none" text={oneLine && isTruncated ? finalStringChildren : ''}>
          {renderElement(render, {
            ...commonProps,
            children: content,
            ref: elementRef,
          })}
        </Tooltip>
      )
    }

    return (
      <Tooltip relation="none" text={oneLine && isTruncated ? finalStringChildren : ''}>
        <a href={href} ref={elementRef} {...commonProps}>
          {content}
        </a>
      </Tooltip>
    )
  },
)

Link.displayName = 'Link'
