import { EyeIcon } from '@ultraviolet/icons/EyeIcon'
import { EyeOffIcon } from '@ultraviolet/icons/EyeOffIcon'
import type { Dispatch, SetStateAction } from 'react'
import { Button } from '../../Action/Button'
import { Stack } from '../../Layout/Stack'
import type { TextInputProps } from './type'
import { textInputStyle } from './styles.css'

export const ShowHidePassword = ({
  size,
  disabled,
  'data-testid': dataTestId,
  setIsPasswordVisible,
  isPasswordVisible,
  label,
}: Pick<TextInputProps, 'size' | 'disabled' | 'data-testid' | 'label'> & {
  setIsPasswordVisible: Dispatch<SetStateAction<boolean>>
  isPasswordVisible: boolean
}) => (
  <Stack alignItems="center" className={textInputStyle.ctaSuffix} direction="row">
    <Button
      accessibleLabel={isPasswordVisible ? `Hide ${label}` : `Show ${label}`}
      aria-pressed={isPasswordVisible}
      data-testid={dataTestId ? `${dataTestId}-visibility-button` : undefined}
      disabled={disabled}
      onClick={() => {
        setIsPasswordVisible(!isPasswordVisible)
      }}
      sentiment="neutral"
      size={size === 'small' ? 'xsmall' : 'small'}
      variant="ghost"
    >
      {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
    </Button>
  </Stack>
)
