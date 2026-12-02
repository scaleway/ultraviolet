import type { Placement } from '@floating-ui/react'
import { Children, cloneElement, isValidElement } from 'react'
import type { ReactNode } from 'react'

/**
 * Default menu alignment: `bottom-end` keeps the menu on screen when the
 * trigger is on the right half, `bottom-start` when it is on the left half.
 */
export const getAutoPlacement = (triggerRect: Pick<DOMRect, 'left' | 'width'>, viewportWidth: number): Placement =>
  triggerRect.left + triggerRect.width / 2 > viewportWidth / 2 ? 'bottom-end' : 'bottom-start'

type ChildType = {
  children: ReactNode
  label?: string
  disclosure?: { props: ChildType }
  searchText?: string
}
/**
 * Search inside a children (React Element) recursively until a result is found
 */
export const searchChildren = (children: ReactNode, searchString: string): ReactNode[] => {
  const searchRegex = new RegExp(searchString, 'iu')

  const matches = Children.map(children, child => {
    if (typeof child === 'string' && child.match(searchRegex)) {
      return child
    }

    if (isValidElement(child)) {
      const childProps = child.props as ChildType

      if (childProps?.searchText?.match(searchRegex)) {
        return cloneElement(child, {
          children: childProps.children,
        } as { children: ReactNode })
      }

      // This is the case where there is a Menu.Group we want to search the Menu.Item only
      if (childProps?.label) {
        return cloneElement(child, {
          children: searchChildren(childProps.children, searchString),
        } as { children: ReactNode })
      }

      // In the case of a nested menu, we want to search both in the disclosure and in the nested elements
      // Recursively search on the nested menu
      if (
        childProps.disclosure &&
        typeof childProps.disclosure.props.children === 'string' &&
        childProps.disclosure.props.children.match(searchRegex)
      ) {
        return child
      }

      // Recursively search the children of this element
      const childMatches = searchChildren(childProps.children, searchString)

      if (childMatches.length > 0) {
        // If any matches are found within this child's children, return the entire child element
        return child
      }
    }

    return null
  })

  // Filter out null values and flatten the array
  return matches ? matches.filter(Boolean) : []
}

const getButtonOrLink = (element: Element | null) => {
  const tag = element?.firstElementChild?.tagName.toLowerCase()
  if (element) {
    if (tag === 'button' && !(element.firstElementChild as HTMLButtonElement).disabled) {
      return element.firstElementChild as HTMLButtonElement
    }
    if (tag === 'a') {
      return element.firstElementChild as HTMLAnchorElement
    }
  }

  return false
}

export const getListItem = (listItems: Element[]) =>
  listItems
    .map(child => getButtonOrLink(child) || getButtonOrLink(child.firstElementChild))
    .filter(element => typeof element !== 'boolean')
