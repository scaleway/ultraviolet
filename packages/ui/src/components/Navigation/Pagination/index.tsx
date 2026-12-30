'use client'

import type { XOR } from '@scaleway/types'
import { useEffect, useRef, useState } from 'react'
import { useBreakpoints } from '../../../hooks/useBreakpoint'
import type { CommonProps } from '../../../types'
import { Stack } from '../../Layout/Stack'
import { PaginationButtons } from './PaginationButtons'
import type { PaginationRenderLink } from './PaginationButtons'
import { PerPage } from './PerPage'
import { paginationStyle } from './styles.css'

type PaginationProps = CommonProps & {
  /**
    The current page (must be between 1 and pageCount included, otherwhile onChange will be called with a correct value)
  */
  page: number
  /**
    Number of page you have
  */
  pageCount: number
  /**
    How many page button you want to have before truncation
  */
  pageTabCount?: number
  hideFirstPage?: boolean
  hideLastPage?: boolean
  /**
    Disable all buttons
  */
  disabled?: boolean
} & XOR<
    [
      {
        /**
         * Number of elements to show per page
         */
        perPage: number
        /**
         * A function that is triggered when perPage changes
         */
        onChangePerPage?: (perPage: number) => void
        /**
         * defines the localized text to display when "perPage" is defined"
         */
        perPageText?: string
        /**
         * Defines the localized text to display the number of items in the list
         */
        numberOfItemsText?: string
        /**
         * Number of items in the list
         */
        numberOfItems: number
        /**
         * Defines the target element for the perPage dropdown menu
         */
        perPagePortalTarget?: HTMLElement
      },
      {
        size?: 'small' | 'medium'
      },
    ]
  > &
  XOR<
    [
      {
        onChange: (newPage: number) => void
      },
      {
        /**
         * Builds the href of a given page. When set, pagination items are rendered as links
         * instead of buttons, which allows real page navigation (prefetching, open in a new tab, SEO)
         */
        hrefBuilder: (page: number) => string
        /**
         * Custom element renderer used instead of the default anchor for each page, e.g. to enable
         * client-side navigation with a routing component. It receives the target page and the props
         * to spread on the link (including the `href` built by `hrefBuilder`).
         *
         * ```tsx
         * <Pagination
         *   hrefBuilder={pageNumber => `/tutorials/${pageNumber}`}
         *   page={2}
         *   pageCount={10}
         *   renderLink={(pageNumber, props) => <NextLink {...props} />}
         * />
         * ```
         *
         * The rendered element must forward the `ref` and spread the props it receives.
         */
        renderLink?: PaginationRenderLink
      },
    ]
  >

/**
 * Pagination is a component to navigate between pages, it is composed of 2 buttons to go to the previous and next page,
 * and a list of buttons to go to a specific page.
 */
export const Pagination = ({
  disabled = false,
  page,
  pageCount,
  onChange,
  hrefBuilder,
  renderLink,
  pageTabCount,
  className,
  id,
  perPage,
  onChangePerPage,
  perPageText,
  numberOfItemsText,
  numberOfItems,
  perPagePortalTarget,
  hideFirstPage,
  hideLastPage,
  size = 'medium',
  'data-testid': dataTestId,
  style,
}: PaginationProps) => {
  const [perPageComputed, setPerPageComputed] = useState(perPage ?? 10)
  const [previousPerPage, setPreviousPerPage] = useState(perPage)
  const rootRef = useRef<HTMLDivElement>(null)
  const breakpoint = useBreakpoints(rootRef, { small: 0, large: 420 })

  useEffect(() => {
    if (page < 1) {
      onChange?.(1)
    }
    if (page > pageCount) {
      onChange?.(pageCount)
    }
  }, [page, pageCount, onChange])

  if (perPage !== previousPerPage) {
    setPreviousPerPage(perPage)
    if (perPage) {
      setPerPageComputed(perPage)
    }
  }

  return (
    <Stack
      direction="row"
      className={rootRef.current ? undefined : paginationStyle.hiddenContainer}
      justifyContent="space-between"
      ref={rootRef}
      style={style}
    >
      {perPage ? (
        <PerPage
          numberOfItems={numberOfItems}
          numberOfItemsText={numberOfItemsText}
          onChangePerPage={onChangePerPage}
          page={page}
          perPage={perPageComputed}
          perPageText={perPageText}
          portalTarget={perPagePortalTarget}
          setPerPage={setPerPageComputed}
        />
      ) : null}
      <PaginationButtons
        className={className}
        data-testid={dataTestId}
        disabled={disabled}
        hrefBuilder={hrefBuilder}
        id={id}
        isSmall={breakpoint.small}
        onChange={onChange}
        page={page}
        pageCount={pageCount}
        pageTabCount={pageTabCount ?? (breakpoint.small ? 3 : 5)}
        renderLink={renderLink}
        size={perPage ? 'small' : size}
        hideFirstPage={hideFirstPage}
        hideLastPage={hideLastPage}
      />
    </Stack>
  )
}

Pagination.displayName = 'Pagination'
