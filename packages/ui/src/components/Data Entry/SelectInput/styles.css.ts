import { theme } from '@ultraviolet/themes'
import { style } from '@vanilla-extract/css'
import {
  comboboxCreate,
  dropdown,
  dropdownCheckbox,
  dropdownContainer,
  dropdownEmptyState,
  dropdownGroup,
  dropdownGroupSelectable,
  dropdownGroupWrapper,
  dropdownInfo,
  dropdownInfoContainer,
  dropdownInfoTextItem,
  dropdownItem,
  dropdownItemBase,
  dropdownLoadMore,
  dropdownSection,
  emptyStateGroupStyle,
  footer,
  optionalInfoPadding,
  searchBar,
} from './components/Dropdown/dropdown.css'
import {
  multiselectStack,
  placeholder,
  plusTag,
  selectBar,
  selectBarBase,
  selectbarState,
  selectBarTags,
  selectedValues,
} from './components/SelectBar/selectBar.css'

// Positioned container so the absolutely positioned visually hidden live regions stay inside the component
const container = style({ position: 'relative', width: '100%' })
const helper = style({
  display: 'block',
  paddingTop: theme.space['0.5'],
})

export const selectInputStyle = {
  container,
  helper,
  dropdown,
  dropdownContainer,
  dropdownGroup,
  dropdownGroupSelectable,
  dropdownGroupWrapper,
  dropdownSection,
  emptyStateGroupStyle,
  dropdownItem,
  dropdownItemBase,
  footer,
  dropdownCheckbox,
  dropdownEmptyState,
  dropdownLoadMore,
  dropdownInfo,
  dropdownInfoContainer,
  dropdownInfoTextItem,
  comboboxCreate,
  selectbarState,
  placeholder,
  selectBarBase,
  selectBar,
  selectBarTags,
  selectedValues,
  plusTag,
  multiselectStack,
  searchBar,
  optionalInfoPadding,
}
