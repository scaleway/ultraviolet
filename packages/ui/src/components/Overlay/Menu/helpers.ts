import { Children, cloneElement, isValidElement } from 'react'
import type { ReactNode } from 'react'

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
  const searchRegex = new RegExp(searchString, 'iv')

  const matches = Children.map(children, child => {
    if (typeof child === 'string' && searchRegex.test(child)) {
      return child
    }

    if (isValidElement<ChildType>(child)) {
      const childProps = child.props

      if (childProps.searchText) {
        const { searchText } = childProps
        if (searchRegex.test(searchText)) {
          return cloneElement(child, {
            children: childProps.children,
          })
        }
      }

      // This is the case where there is a Menu.Group we want to search the Menu.Item only
      if (childProps.label) {
        return cloneElement(child, {
          children: searchChildren(childProps.children, searchString),
        })
      }

      // In the case of a nested menu, we want to search both in the disclosure and in the nested elements
      // Recursively search on the nested menu
      if (
        childProps.disclosure &&
        typeof childProps.disclosure.props.children === 'string' &&
        searchRegex.test(childProps.disclosure.props.children)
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
    if (tag === 'a' && element.firstElementChild) {
      return element.firstElementChild as HTMLAnchorElement
    }
  }

  return false
}

export const getListItem = (listItems: Element[]) =>
  listItems
    .map(child => getButtonOrLink(child) || getButtonOrLink(child.firstElementChild))
    .filter(element => typeof element !== 'boolean')
