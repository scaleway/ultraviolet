import { screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expectNoViolations } from '@utils/test'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Modal } from '..'
import { renderWithTheme, THEMES } from '../../../../__tests__/helpers'
import { Button } from '../../../Action/Button'
import { Text } from '../../../Typography/Text'
import { Dialog } from '../../Dialog'
import { Menu } from '../../Menu'
import illustration from '../__stories__/assets/illustration.webp'

const ProgrammaticModal = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Open programmatic modal
      </button>
      <Modal accessibleLabel="Programmatic modal" onClose={() => setOpen(false)} open={open}>
        <p>Content</p>
      </Modal>
    </>
  )
}

// Mirrors the console's "row menu swaps its dialog on submit" pattern: the
// menu item is the dialog's disclosure, and submitting the dialog unmounts it
// in the same tick as close() — while it is still shown.
const SwappedDialogMenu = () => {
  const [locked, setLocked] = useState(false)

  return (
    <Menu disclosure={<Button>Open menu</Button>}>
      {locked ? (
        <Menu.Item>Organization locked</Menu.Item>
      ) : (
        <Dialog disclosure={<Menu.Item>Lock organization</Menu.Item>} sentiment="danger" title="Lock organization">
          {({ close }) => (
            <Button
              sentiment="danger"
              onClick={() => {
                close()
                setLocked(true)
              }}
            >
              Lock
            </Button>
          )}
        </Dialog>
      )}
    </Menu>
  )
}

// Control case: the same dialog, closed while staying mounted.
const StableDialogMenu = () => (
  <Menu disclosure={<Button>Open stable menu</Button>}>
    <Dialog disclosure={<Menu.Item>Open dialog</Menu.Item>} sentiment="primary" title="Stable dialog">
      {({ close }) => <Button onClick={close}>Close dialog</Button>}
    </Dialog>
  </Menu>
)

describe('modal - A11y', { tags: ['a11y'] }, () => {
  describe('axe checks', () => {
    it.for(THEMES)('should not have violations when open (theme: %s)', async currentTheme => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" open>
          <Text as="h2" sentiment="neutral" variant="headingSmallStrong">
            Settings
          </Text>
          <Button>Save</Button>
        </Modal>,
        currentTheme,
      )

      await expectNoViolations(document.body)
    })
  })

  describe('accessible name and description', () => {
    it('should be named by accessibleLabel rendered in a VisuallyHidden element', () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" open>
          <p>Content</p>
        </Modal>,
      )

      expect(screen.getByRole('dialog')).toHaveAccessibleName('Settings')
      expect(screen.getByText('Settings')).toBeVisuallyHidden()
    })

    it('should fall back deprecated ariaLabel to accessibleLabel', () => {
      renderWithTheme(
        <Modal ariaLabel="Settings" open>
          <p>Content</p>
        </Modal>,
      )

      expect(screen.getByRole('dialog')).toHaveAccessibleName('Settings')
      expect(screen.getByText('Settings')).toBeVisuallyHidden()
    })

    it('should prefer accessibleLabel over ariaLabel when both are set', () => {
      renderWithTheme(
        <Modal accessibleLabel="primary" ariaLabel="secondary" open>
          <p>Content</p>
        </Modal>,
      )

      expect(screen.getByRole('dialog')).toHaveAccessibleName('primary')
      expect(screen.getByText('primary')).toBeVisuallyHidden()
    })

    it('should be named by the element referenced by ariaLabelledBy', () => {
      renderWithTheme(
        <Modal ariaLabelledBy="modal-title" open>
          <h2 id="modal-title">Settings</h2>
          <p>Content</p>
        </Modal>,
      )

      expect(screen.getByRole('dialog')).toHaveAccessibleName('Settings')
    })

    it('should be described by the element referenced by ariaDescribedBy', () => {
      renderWithTheme(
        <Modal ariaDescribedBy="modal-description" open>
          <h2>Delete server</h2>
          <p id="modal-description">This action cannot be undone.</p>
        </Modal>,
      )

      expect(screen.getByRole('dialog')).toHaveAccessibleDescription('This action cannot be undone.')
    })
  })

  describe('focus management', () => {
    it('should move focus to the first focusable element on open', async () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" disclosure={<button type="button">Open settings</button>}>
          <button type="button">First action</button>
          <button type="button">Second action</button>
        </Modal>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Open settings' }))

      expect(screen.getByRole('button', { name: 'First action' })).toHaveFocus()
    })

    it('should focus the dialog when it contains no focusable element', async () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" disclosure={<button type="button">Open settings</button>} isClosable={false}>
          <p>Content</p>
        </Modal>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Open settings' }))

      expect(screen.getByRole('dialog')).toHaveFocus()
    })

    it('should return focus to the disclosure after closing', async () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" disclosure={<button type="button">Open settings</button>}>
          <p>Content</p>
        </Modal>,
      )
      const trigger = screen.getByRole('button', { name: 'Open settings' })

      await userEvent.click(trigger)
      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      expect(trigger).toHaveFocus()
    })

    it('should return focus to the previously focused element when a programmatic modal closes', async () => {
      renderWithTheme(<ProgrammaticModal />)
      const trigger = screen.getByRole('button', { name: 'Open programmatic modal' })

      await userEvent.click(trigger)
      expect(screen.getByRole('dialog')).toBeVisible()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      expect(trigger).toHaveFocus()
    })
  })

  describe('dialog opened from a menu item', () => {
    it('should reopen the menu on the first disclosure click when the dialog closed while staying mounted', async () => {
      renderWithTheme(<StableDialogMenu />)
      const disclosure = screen.getByRole('button', { name: 'Open stable menu' })

      await userEvent.click(disclosure)
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open dialog' }))
      expect(screen.getByRole('dialog')).toBeVisible()

      await userEvent.click(screen.getByRole('button', { name: 'Close dialog' }))
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

      await userEvent.click(disclosure)
      expect(disclosure).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('menuitem', { name: 'Open dialog' })).toBeVisible()
    })

    it('should reopen the menu on the first disclosure click when the dialog was unmounted while shown', async () => {
      renderWithTheme(<SwappedDialogMenu />)
      const disclosure = screen.getByRole('button', { name: 'Open menu' })

      await userEvent.click(disclosure)
      await userEvent.click(screen.getByRole('menuitem', { name: 'Lock organization' }))
      expect(screen.getByRole('dialog')).toBeVisible()

      await userEvent.click(screen.getByRole('button', { name: 'Lock' }))
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

      await userEvent.click(disclosure)
      expect(disclosure).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('menuitem', { name: 'Organization locked' })).toBeVisible()
    })
  })

  describe('images', () => {
    it('should mark the image as decorative by default', () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" image={illustration} open>
          <p>Content</p>
        </Modal>,
      )

      expect(document.querySelector('dialog img')).toHaveAttribute('alt', '')
    })

    it('should use imageAlt when provided', () => {
      renderWithTheme(
        <Modal accessibleLabel="Settings" image={illustration} imageAlt="A server illustration" open>
          <p>Content</p>
        </Modal>,
      )

      expect(screen.getByRole('img')).toHaveAccessibleName('A server illustration')
    })
  })
})
