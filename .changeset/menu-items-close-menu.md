---
"@ultraviolet/ui": minor
---

`Menu`: items now always close the menu when clicked. `Menu.Item`'s `hideOnClick` and `Menu`'s `hideOnClickItem` props are deprecated and ignored.

A `Menu.Item` that opens a `Modal` or `Dialog` keeps the menu mounted but hidden while the dialog is open, then closes the whole menu tree when the dialog closes. A `Menu.Item` that opens a `Popover` leaves the menu open. `Popover` and `SelectInput` behavior is unchanged.
