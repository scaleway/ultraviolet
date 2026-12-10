---
"@ultraviolet/ui": minor

---

`NumberInput`: fix accessibility issues :
- `aria-label` deprecated, use `accessibleLabel` instead
- accessible label of controls changed from min/plus to `Decrease ${label}`/`Increase ${label}`
- `aria-invalid` added when error is set to a truthy value
- controls return focus to input after click
- add icons for error and success states

Those changes might break some tests.