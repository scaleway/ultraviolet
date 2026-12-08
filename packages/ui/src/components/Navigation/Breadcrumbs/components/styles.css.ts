import { theme } from '@ultraviolet/themes'
import { createVar, globalStyle, style } from '@vanilla-extract/css'

export const maxWidthVar = createVar({
  inherits: false,
  initialValue: 'fit-content',
  syntax: '*',
})
export const minWidthVar = createVar({
  inherits: false,
  initialValue: 'auto',
  syntax: '*',
})

export const link = style({
  overflow: 'hidden',
  paddingRight: theme.space[1],
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const content = style({
  display: 'block',
  maxWidth: maxWidthVar,
  minWidth: minWidthVar,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const itemContainer = style({
  alignItems: 'center',
  display: 'flex',
  flex: '1',
  maxWidth: maxWidthVar,
  minWidth: minWidthVar,
})

export const contentBreadcrumbsText = style({})
export const item = style({})

globalStyle(`${item}:not(:first-child) ${link}, ${item}:not(:first-child) ${contentBreadcrumbsText}`, {
  padding: `0 ${theme.space[1]}`,
})
