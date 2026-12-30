'use client'

import { cn } from '@ultraviolet/utils'
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { Stack } from '../../../components/Layout/Stack'
import { Text } from '../../../components/Typography/Text'
import { isStringOrNumberArray } from '../../../helpers/isStringOrNumberArray'
import type { CommonProps } from '../../../types'
import { InfoTableContext } from '../Context'
import { infoTableStyle } from '../styles.css'

export type CellProps = CommonProps & {
  children: ReactNode
  title: ReactNode
  multiline?: boolean
}

export const InfoTableCell = ({
  children,
  title,
  multiline = false,
  style,
  className,
  id,
  'data-testid': dataTestId,
}: CellProps) => {
  const { size } = useContext(InfoTableContext)

  return (
    <Stack gap="0.5" minWidth="0" style={style} width="100%" className={className} id={id} data-testid={dataTestId}>
      <Text
        as="dt"
        className={infoTableStyle.term}
        prominence="weak"
        sentiment="neutral"
        variant={size === 'small' ? 'captionStrong' : 'bodySmallStrong'}
      >
        {title}
      </Text>
      <Text
        as="dd"
        className={cn(
          infoTableStyle.desc,
          typeof children === 'string' || isStringOrNumberArray(children) ? '' : infoTableStyle.descFlex,
        )}
        oneLine={!multiline}
        prominence="default"
        sentiment="neutral"
        variant={size === 'small' ? 'bodySmall' : 'body'}
      >
        {children}
      </Text>
    </Stack>
  )
}
InfoTableCell.displayName = 'Infotable.Cell'
