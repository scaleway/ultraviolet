'use client'

import { useClipboard } from '@scaleway/use-clipboard'
import { CloseIcon } from '@ultraviolet/icons/CloseIcon'
import { CopyContentIcon } from '@ultraviolet/icons/CopyContentIcon'
import { cn } from '@ultraviolet/utils'
import { useMemo } from 'react'
import { Loader } from '../../Feedback/Loader'
import { Row } from '../../Layout/Row'
import { Separator } from '../../Layout/Separator'
import { Stack } from '../../Layout/Stack'
import { VisuallyHidden } from '../../Other/VisuallyHidden'
import { Tooltip } from '../../Overlay/Tooltip'
import { Text } from '../../Typography/Text'
import type { TagProps } from './type'
import { tagStyle } from './styles.css'

const COPY_DURATION = 2500

/**
 * Tag component is used to display a short text description of an item. It can be used to display a category
 * or any other metadata.
 */
export const Tag = ({
  children,
  isLoading,
  onClose,
  copiable = false,
  copyButton,
  copyText = 'Copy',
  copiedText = 'Copied!',
  disabled,
  sentiment = 'neutral',
  variant = 'default',
  className,
  style,
  keyValue,
  closeButtonText = 'Remove tag',
  'data-testid': dataTestId,
  id,
}: TagProps) => {
  const stringChildren = useMemo(() => {
    if (typeof children === 'string') {
      return children
    }

    if (Array.isArray(children)) {
      return children.filter(child => typeof child === 'string').join('')
    }

    if (typeof children === 'number') {
      return children.toString()
    }

    if (keyValue) {
      return `${keyValue.key}:${keyValue.value}`
    }

    return ''
  }, [children, keyValue])

  const [isCopied, setCopied] = useClipboard(stringChildren, {
    successDuration: COPY_DURATION,
  })

  const isCopiable = copiable && !disabled
  const TagInner = copiable ? 'button' : 'span'
  const copyTextTooltip = isCopied ? copiedText : copyText

  const textProps = {
    as: 'span',
    variant: variant === 'code' ? 'code' : 'caption',
    oneLine: true,
    sentiment: disabled ? 'neutral' : sentiment,
    disabled,
  } as const

  return (
    <>
      <Tooltip text={isCopiable ? copyTextTooltip : null} relation="description">
        <Stack
          direction="row"
          className={tagStyle.wrapper[copiable ? 'copiable' : 'notCopiable']}
          width="fit-content"
          maxWidth="100%"
        >
          <TagInner
            className={cn(
              className,
              tagStyle.content[copiable ? 'copiable' : 'notCopiable'],
              tagStyle.container({
                disabled,
                sentiment,
                closable: Boolean(onClose),
                copiable: copiable && !disabled,
                isButton: false,
              }),
            )}
            data-testid={dataTestId}
            id={id}
            style={style}
            onClick={() => {
              if (isCopiable) {
                setCopied().catch(() => null)
              }
            }}
            {...(copiable ? { type: 'button', disabled } : { 'aria-disabled': disabled ? true : undefined })}
          >
            {keyValue ? (
              <Row templateColumns="minmax(0, auto) 1px minmax(0, auto)" gap={1} className={tagStyle.text}>
                <Text {...textProps}>{keyValue.key}</Text>
                <Separator
                  sentiment={disabled ? 'neutral' : sentiment}
                  direction="vertical"
                  thickness={1}
                  className={tagStyle.separator}
                  aria-hidden
                />
                <Text {...textProps}>{keyValue.value}</Text>
              </Row>
            ) : (
              <Text className={tagStyle.text} {...textProps}>
                {children}
              </Text>
            )}
            {copiable && copyButton && !isLoading ? <CopyContentIcon size="xsmall" /> : null}
            {isLoading ? <Loader active size="small" label="Loading" /> : null}
          </TagInner>
          {onClose ? (
            <button
              data-testid="close-tag"
              disabled={disabled}
              onClick={onClose}
              type="button"
              className={tagStyle.container({ disabled, isButton: true, sentiment })}
            >
              <VisuallyHidden>
                {closeButtonText} {stringChildren}
              </VisuallyHidden>
              <CloseIcon size="small" />
            </button>
          ) : null}
        </Stack>
      </Tooltip>
      {isCopiable ? (
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
        <VisuallyHidden role="status">{isCopied ? copiedText : ''}</VisuallyHidden>
      ) : null}
    </>
  )
}

Tag.displayName = 'Tag'
