import { act, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Toast, toast, ToastContainer } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'

describe('toaster', () => {
  afterEach(() => {
    vi.clearAllTimers()
  })

  describe('components', () => {
    it('renders correctly Toast.Button', () => {
      const { asFragment } = renderWithTheme(<Toast.Button>Test</Toast.Button>)

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders correctly Toast.Button and variant ghost', () => {
      const { asFragment } = renderWithTheme(<Toast.Button variant="ghost">Test</Toast.Button>)

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders correctly Toast.Link', () => {
      const { asFragment } = renderWithTheme(<Toast.Link href="scaleway.com">Test</Toast.Link>)

      expect(asFragment()).toMatchSnapshot()
    })
  })

  it('renders correctly with all kind of toast', async () => {
    const { asFragment } = renderWithTheme(<ToastContainer />, 'light', {
      container: document.body,
    })

    act(() => {
      toast.success('This is a success', {
        toastId: 'success',
      })
    })

    await expect(screen.findByText('This is a success')).resolves.toMatchSnapshot()
    expect(screen.getByRole('status')).toHaveTextContent('This is a success')

    act(() => {
      toast.error('This is an error', {
        toastId: 'error',
      })
    })

    await expect(screen.findByText('This is an error')).resolves.toMatchSnapshot()
    expect(screen.getByRole('alert')).toHaveTextContent('This is an error')

    act(() => {
      toast.warning('This is a warning', {
        toastId: 'warning',
      })
    })

    await expect(screen.findByText('This is a warning')).resolves.toMatchSnapshot()
    expect(screen.getAllByRole('alert')).toHaveLength(2)

    expect(asFragment()).toMatchSnapshot()
  })
})
