import { render, renderHook } from '@testing-library/react'
import type { RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@ultraviolet/themes/v2'
import type { ThemeOption } from '@ultraviolet/themes/v2'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import type { FormErrors, UseFormProps } from '..'
import { Form, useForm } from '..'
import { mockErrors } from '../mocks/mockErrors'

export const ComponentWrapper = ({ children, theme = 'light' }: { children?: ReactNode; theme?: ThemeOption }) => (
  <ThemeProvider initialTheme={theme}>
    <div data-testid="testing">{children}</div>
  </ThemeProvider>
)

export const renderWithTheme = (component: ReactNode, theme?: ThemeOption, options?: RenderOptions) => {
  const result = render(component, {
    ...options,
    wrapper: ({ children }) => <ComponentWrapper theme={theme}>{children}</ComponentWrapper>,
  })

  return result
}

export const mockFormErrors: FormErrors = mockErrors

export const renderWithForm = (
  compoment: ReactElement,
  useFormProps?: UseFormProps,
  formProps?: Partial<ComponentProps<typeof Form>>,
  theme?: ThemeOption,
) => {
  const { result } = renderHook(() => useForm({ mode: 'onChange', ...useFormProps }))

  const renderResult = renderWithTheme(
    <Form errors={mockFormErrors} methods={result.current} onSubmit={() => {}} {...formProps}>
      {compoment}
    </Form>,
    theme,
  )

  return {
    ...renderResult,
    resultForm: result,
  }
}

export const defaultError = new Error('Default error message')
