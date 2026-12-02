import type { KeyboardEventHandler } from 'react'

const onKeyOnlyNumbers: KeyboardEventHandler = e => {
  // `e.which` and `e.keyCode` are deprecated (https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent)
  const keyCode = e.key.codePointAt(0) ?? 0
  if (keyCode < 48 || keyCode > 57) {
    e.preventDefault()
  }
}

export default onKeyOnlyNumbers
