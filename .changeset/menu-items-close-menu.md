---
"@ultraviolet/ui": minor
---

`Menu`: items now always close the menu when clicked. `Menu.Item`'s `hideOnClick` and `Menu`'s `hideOnClickItem` props are deprecated and ignored. Opening a `Modal` or `Popover` from a menu item keeps the menu mounted but hidden while the dialog is open, then closes it when the dialog closes.
