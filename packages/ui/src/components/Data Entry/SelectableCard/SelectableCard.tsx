'use client'

import { cn } from '@ultraviolet/utils'
import { assignInlineVars } from '@vanilla-extract/dynamic'
import { forwardRef, useCallback, useMemo, useRef } from 'react'
import type { ForwardedRef, KeyboardEventHandler, MouseEventHandler } from 'react'
import { isPlainTextContent } from '../../../helpers/isPlainTextContent'
import { Stack } from '../../Layout/Stack'
import { Tooltip } from '../../Overlay/Tooltip'
import { Text } from '../../Typography/Text'
import { IllustrationContainer } from './IllustrationContainer'
import { MultiStateInput } from './MultiStateInput'
import type { SelectableCardProps } from './types'
import { selectableCardStyle } from './styles.css'
import { widthSelectable } from './variables.css'

/**
 * SelectableCard is a component that can be used to create a radio or checkbox card.
 * It can be used to create a list of selectable items or a single selectable item.
 */
export const SelectableCard = forwardRef(
  (
    {
      name,
      value,
      onChange,
      showTick = false,
      type = 'radio',
      checked = false,
      disabled = false,
      children,
      className,
      isError,
      onFocus,
      onBlur,
      tooltip,
      id,
      label,
      labelDescription,
      labelDescriptionAlignment = 'right',
      'data-testid': dataTestId,
      productIcon,
      illustration,
      'aria-label': ariaLabel,
      style,
      size = 'large',
      indented = true,
    }: SelectableCardProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const innerRef = useRef<HTMLInputElement>(null)
    const childrenRef = useRef<HTMLDivElement>(null)
    const image = useMemo(() => {
      if (illustration) {
        return 'illustration'
      }
      if (productIcon) {
        return 'icon'
      }

      return 'none'
    }, [illustration, productIcon])

    const onKeyDown: KeyboardEventHandler = useCallback(
      event => {
        if (event.key === ' ' && innerRef?.current) {
          event.preventDefault()
          innerRef.current.click()
        }
      },
      [innerRef],
    )

    const isTextChildren = typeof children !== 'function' && isPlainTextContent(children)

    const isComplexChildren = typeof children === 'function' || (typeof children === 'object' && !isTextChildren)

    const onClickContainer: MouseEventHandler<HTMLDivElement> = useCallback(
      event => {
        if (innerRef.current && !disabled) {
          const inputElement = innerRef.current
          const labelElement = document.querySelector(`label[for="${inputElement.id}"]`)

          // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          const targetNode = event.target as Node

          // Check if the event target is the input element, its associated label, or the children content
          if (!(inputElement.contains(targetNode) || labelElement?.contains(targetNode))) {
            inputElement.click()
          }
        }
      },
      [disabled],
    )

    const isCheckboxOrToggle = type === 'checkbox' || type === 'toggle'

    const isChildrenClickable = !(isCheckboxOrToggle && isComplexChildren)

    const inputsProps = {
      'aria-label': ariaLabel,
      checked,
      'data-error': isError,
      disabled,
      id,
      innerRef,
      isError,
      label,
      name,
      onBlur,
      onChange,
      onFocus,
      type,
      value,
      size,
    }

    // oxlint-disable-next-line typescript/promise-function-async
    const renderChildren = () => {
      if (typeof children === 'function') {
        return children({ checked, disabled })
      }

      if (isTextChildren) {
        return (
          <Text as="p" prominence="weak" sentiment="neutral" variant="bodySmall" disabled={disabled}>
            {children}
          </Text>
        )
      }

      return children
    }

    const content = (
      <Tooltip containerFullHeight={!!tooltip} text={tooltip}>
        <Stack
          alignItems="flex-start"
          className={cn(
            className,
            isChildrenClickable ? selectableCardStyle.containerClickableChildren : '',
            selectableCardStyle.container({
              cursor: isCheckboxOrToggle && isComplexChildren ? 'default' : 'custom',
              image,
              size,
            }),
            label
              ? cn(
                  selectableCardStyle.labelContainerSelectableCardLabel,
                  labelDescriptionAlignment === 'left'
                    ? selectableCardStyle.labelContainerSelectableCardLabelDescription
                    : '',
                )
              : selectableCardStyle.labelContainerSelectableCardNoLabel,
          )}
          data-checked={checked}
          data-disabled={disabled}
          data-error={isError}
          data-show-tick={showTick}
          data-testid={dataTestId}
          data-type={type}
          direction={label ? 'column' : 'row'}
          flex={1}
          gap={0.5}
          onClick={isChildrenClickable ? onClickContainer : undefined}
          onKeyDown={onKeyDown}
          ref={ref}
          role="button"
          style={{
            ...assignInlineVars({
              [widthSelectable]: label ? '100%' : 'auto',
            }),
            ...style,
          }}
          tabIndex={disabled ? undefined : 0}
        >
          <IllustrationContainer illustration={illustration} productIcon={productIcon} size={size}>
            {labelDescription ? (
              <Stack width="100%" direction="row" gap={1} alignItems="center">
                <MultiStateInput {...inputsProps} />
                {labelDescription}
              </Stack>
            ) : (
              <MultiStateInput {...inputsProps} />
            )}

            {children ? (
              <Stack
                className={cn(
                  selectableCardStyle.stack({
                    defaultCursor: isCheckboxOrToggle && isComplexChildren,
                    label: !!label && showTick,
                  }),
                  !!label && showTick && indented ? selectableCardStyle.indentedCard : undefined,
                )}

                onKeyDown={event => event.stopPropagation()}
                ref={childrenRef}
                width="100%"
              >
                {renderChildren()}
              </Stack>
            ) : null}
          </IllustrationContainer>
        </Stack>
      </Tooltip>
    )

    return tooltip ? <Stack flex={1}>{content}</Stack> : content
  },
)

SelectableCard.displayName = 'SelectableCard'
