'use client'

import { useClipboard } from '@scaleway/use-clipboard'
import { CheckIcon } from '@ultraviolet/icons/CheckIcon'
import { CopyContentIcon } from '@ultraviolet/icons/CopyContentIcon'
import type { ComponentProps } from 'react'
import type { CommonProps } from '../../../types'
import { Button } from '../Button'

const COPY_DURATION = 2500

type CopyButtonProps = CommonProps & {
  size?: 'xsmall' | 'small' | 'medium' | 'large'
  value: string
  copyText?: string
  copiedText?: string
  sentiment?: ComponentProps<typeof Button>['sentiment']
  bordered?: boolean
  children?: string
  onCopy?: () => void
}

/**
 * CopyButton is a button that copies a given value to the clipboard.
 */
export const CopyButton = ({
  size = 'small',
  value,
  copyText = 'Copy',
  copiedText = 'Copied!',
  sentiment = 'primary',
  bordered,
  className,
  id,
  children,
  'data-testid': dataTestId,
  onCopy,
  style,
}: CopyButtonProps) => {
  const [isCopied, setCopied] = useClipboard(value, {
    successDuration: COPY_DURATION,
  })

  return (
    <Button
      className={className}
      data-testid={dataTestId}
      id={id}
      onClick={() => {
        setCopied()
          .then(() => {
            onCopy?.()
          })
          .catch(() => null)
      }}
      sentiment={sentiment}
      size={size}
      style={style}
      tooltipLabel={isCopied ? copiedText : copyText}
      type="button"
      variant={bordered ? 'outlined' : 'ghost'}
    >
      {isCopied ? <CheckIcon /> : <CopyContentIcon />}
      {children}
    </Button>
  )
}

CopyButton.displayName = 'CopyButton'
