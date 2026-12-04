---
"@ultraviolet/ui": patch
---

`Menu`: inject a pass-through `onClick` into the disclosure again so disclosures relying on its presence (e.g. `Breadcrumbs.Item`) render a button instead of a plain div
