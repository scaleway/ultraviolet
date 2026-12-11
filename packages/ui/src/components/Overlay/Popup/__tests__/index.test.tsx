import { screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Popup } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'
import { Modal } from '../../Modal'
import { usePopupContext } from '../context'

const renderPopup = ({
  rootProps = {},
  triggerEvent,
  panelProps = {},
}: {
  rootProps?: Partial<Parameters<typeof Popup.Root>[0]>
  triggerEvent?: 'click' | 'hover'
  panelProps?: Partial<Parameters<typeof Popup.Panel>[0]>
} = {}) =>
  renderWithTheme(
    <Popup.Root {...rootProps}>
      <Popup.Trigger {...(triggerEvent ? { triggerEvent } : {})}>
        <button type="button">Open</button>
      </Popup.Trigger>
      <Popup.Panel {...panelProps}>Content</Popup.Panel>
    </Popup.Root>,
  )

describe('popup', () => {
  describe('trigger', () => {
    it('should be closed by default', () => {
      renderPopup()
      expect(screen.queryByText('Content')).not.toBeInTheDocument()
    })

    it('should open and close on click on the trigger', async () => {
      renderPopup()

      const trigger = screen.getByRole('button', { name: 'Open' })

      await userEvent.click(trigger)
      expect(screen.getByRole('dialog')).toBeVisible()

      await userEvent.click(trigger)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('should open and close on hover', async () => {
      renderPopup({ triggerEvent: 'hover' })
      const trigger = screen.getByRole('button', { name: 'Open' })

      await userEvent.hover(trigger)
      expect(screen.getByRole('dialog')).toBeVisible()

      await userEvent.unhover(trigger)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  describe('dismiss', () => {
    it('should call onOpenChange when dismissed by Escape', async () => {
      const onOpenChange = vi.fn()
      renderPopup({ rootProps: { defaultVisible: true, onOpenChange } })

      await userEvent.keyboard('{Escape}')

      expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    it('should not close an enclosing Modal when clicking a menu item in the Popup', async () => {
      const onClose = vi.fn()

      const MenuList = () => {
        const { setOpen } = usePopupContext()

        return (
          <>
            <Popup.Trigger>
              <button type="button">Open</button>
            </Popup.Trigger>
            <Popup.Panel role="menu" accessibleLabel="Actions">
              <button type="button" role="menuitem" onClick={() => setOpen(false)}>
                Create
              </button>
            </Popup.Panel>
          </>
        )
      }

      renderWithTheme(
        <Modal ariaLabel="modal-test" open onClose={onClose}>
          <Popup.Root>
            <MenuList />
          </Popup.Root>
        </Modal>,
        undefined,
        { container: document.body },
      )

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Create' }))

      expect(screen.queryByRole('menuitem', { name: 'Create' })).not.toBeInTheDocument()
      expect(onClose).not.toHaveBeenCalled()
      expect(screen.getByRole('dialog')).toBeVisible()
    })

    it('should suspend the popup while a Modal inside it is open', async () => {
      renderWithTheme(
        <Popup.Root>
          <Popup.Trigger>
            <button type="button">Open</button>
          </Popup.Trigger>
          <Popup.Panel>
            <Modal disclosure={<button type="button">Open modal</button>}>
              <button type="button">In Modal</button>
            </Modal>
          </Popup.Panel>
        </Popup.Root>,
      )

      const trigger = screen.getByRole('button', { name: 'Open' })
      await userEvent.click(trigger)
      const panel = screen.getByRole('dialog')

      await userEvent.click(await screen.findByRole('button', { name: 'Open modal' }))
      const inModalButton = await screen.findByRole('button', { name: 'In Modal' })

      expect(inModalButton).toHaveFocus()
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
      // The panel stays mounted for the Modal but is hidden and inert.
      expect(panel).toBeInTheDocument()
      expect(panel).not.toBeVisible()
      expect(panel).toHaveAttribute('inert')
      expect(panel).toHaveAttribute('hidden')

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())
      await waitFor(() => expect(trigger).toHaveFocus())
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await waitFor(() => expect(screen.queryByText('Open modal')).not.toBeInTheDocument())
    })

    it('should not release the popup when a Modal nested in another Modal closes', async () => {
      renderWithTheme(
        <Popup.Root>
          <Popup.Trigger>
            <button type="button">Open</button>
          </Popup.Trigger>
          <Popup.Panel>
            <Modal disclosure={<button type="button">Open outer</button>}>
              <button type="button">In outer</button>
              <Modal disclosure={<button type="button">Open inner</button>}>
                <button type="button">In inner</button>
              </Modal>
            </Modal>
          </Popup.Panel>
        </Popup.Root>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      await userEvent.click(screen.getByRole('button', { name: 'Open outer' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Open inner' }))
      expect(screen.getByRole('button', { name: 'In inner' })).toHaveFocus()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('button', { name: 'In inner' })).not.toBeInTheDocument())
      // The parent Modal and the popup it keeps mounted must survive the nested Modal.
      expect(screen.getByRole('button', { name: 'In outer' })).toBeVisible()
      expect(screen.getByRole('button', { name: 'Open inner' })).toHaveFocus()
    })

    it('should keep the panel hidden while it exits after a Modal closes', async () => {
      renderWithTheme(
        <Popup.Root>
          <Popup.Trigger>
            <button type="button">Open</button>
          </Popup.Trigger>
          <Popup.Panel>
            <Modal disclosure={<button type="button">Open modal</button>}>
              <button type="button">In Modal</button>
            </Modal>
          </Popup.Panel>
        </Popup.Root>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      const panel = screen.getByRole('dialog')

      await userEvent.click(screen.getByRole('button', { name: 'Open modal' }))
      await waitFor(() => expect(panel).not.toBeVisible())

      // The panel must never become visible again before it leaves the DOM:
      // removing `hidden` during the exit animation is the flash we guard against.
      let flashedVisible = false
      const observer = new MutationObserver(() => {
        if (panel.isConnected && !panel.hasAttribute('hidden')) {
          flashedVisible = true
        }
      })
      observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] })

      await userEvent.click(screen.getByRole('button', { name: 'close' }))

      await waitFor(() => expect(panel).not.toBeInTheDocument())
      observer.disconnect()

      expect(flashedVisible).toBe(false)

      // Reopening after the suspension must show the panel again.
      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible())
    })

    it('should keep the trigger focused and not throw on a second Escape after the Modal closed', async () => {
      renderWithTheme(
        <Popup.Root>
          <Popup.Trigger>
            <button type="button">Open</button>
          </Popup.Trigger>
          <Popup.Panel>
            <Modal disclosure={<button type="button">Open modal</button>}>
              <button type="button">In Modal</button>
            </Modal>
          </Popup.Panel>
        </Popup.Root>,
      )

      const trigger = screen.getByRole('button', { name: 'Open' })
      await userEvent.click(trigger)

      await userEvent.click(await screen.findByRole('button', { name: 'Open modal' }))
      await waitFor(() => expect(screen.getByRole('button', { name: 'In Modal' })).toHaveFocus())

      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())
      await waitFor(() => expect(trigger).toHaveFocus())

      await userEvent.keyboard('{Escape}')

      expect(trigger).toHaveFocus()
    })

    it('should call onOpenChange when dismissed by an outside click', async () => {
      const onOpenChange = vi.fn()
      renderPopup({ rootProps: { defaultVisible: true, onOpenChange } })

      await userEvent.click(document.body)

      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })

  describe('controlled / uncontrolled', () => {
    it('should respect defaultVisible in uncontrolled mode', () => {
      renderPopup({ rootProps: { defaultVisible: true } })
      expect(screen.getByRole('dialog')).toBeVisible()
    })

    it('should not update internal state in controlled mode', async () => {
      const onOpenChange = vi.fn()
      renderPopup({ rootProps: { visible: false, onOpenChange } })

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))

      expect(onOpenChange).toHaveBeenCalledWith(true)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('should show the panel again when reopened through the visible prop after a Modal', async () => {
      const ControlledPopup = () => {
        const [visible, setVisible] = useState(false)

        return (
          <>
            <button type="button" onClick={() => setVisible(true)}>
              Reopen
            </button>
            <Popup.Root visible={visible} onOpenChange={setVisible}>
              <Popup.Trigger>
                <button type="button">Open</button>
              </Popup.Trigger>
              <Popup.Panel>
                <Modal disclosure={<button type="button">Open modal</button>}>
                  <button type="button">In Modal</button>
                </Modal>
              </Popup.Panel>
            </Popup.Root>
          </>
        )
      }

      renderWithTheme(<ControlledPopup />)

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Open modal' }))
      await waitFor(() => expect(screen.getByRole('button', { name: 'In Modal' })).toHaveFocus())

      await userEvent.click(screen.getByRole('button', { name: 'close' }))
      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())

      await userEvent.click(screen.getByRole('button', { name: 'Reopen' }))
      await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible())
    })
  })

  describe('panel', () => {
    it('should reflect the placement on the panel', async () => {
      renderPopup({ panelProps: { placement: 'top' } })

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))

      expect(screen.getByRole('dialog')).toHaveAttribute('data-placement', 'top')
    })

    it('should render an arrow when arrow is true', async () => {
      renderPopup({ panelProps: { arrow: true } })

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))

      expect(screen.getByRole('dialog').querySelector('svg')).toBeInTheDocument()
    })

    it('should sync the panel width to the trigger width when matchTriggerWidth is true', async () => {
      renderPopup({ panelProps: { matchTriggerWidth: true } })
      const trigger = screen.getByRole('button', { name: 'Open' })
      trigger.getBoundingClientRect = () => ({
        bottom: 20,
        height: 20,
        left: 0,
        right: 240,
        top: 0,
        width: 240,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      })

      await userEvent.click(trigger)

      await waitFor(() => expect(screen.getByRole('dialog')).toHaveStyle({ width: '240px' }))
    })

    it('should use triggerContainerRef as the anchored and measured element', async () => {
      const ContainerTrigger = () => {
        const containerRef = useRef<HTMLDivElement>(null)

        return (
          <div data-testid="trigger-container" ref={containerRef} style={{ width: '400px' }}>
            <Popup.Root>
              <Popup.Trigger triggerContainerRef={containerRef}>
                <button type="button">Open</button>
              </Popup.Trigger>
              <Popup.Panel matchTriggerWidth>Content</Popup.Panel>
            </Popup.Root>
          </div>
        )
      }

      renderWithTheme(<ContainerTrigger />)

      const container = screen.getByTestId('trigger-container')
      const trigger = screen.getByRole('button', { name: 'Open' })
      const rect = (width: number) => ({
        bottom: 20,
        height: 20,
        left: 0,
        right: width,
        top: 0,
        width,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      })
      container.getBoundingClientRect = () => rect(400)
      trigger.getBoundingClientRect = () => rect(200)

      await userEvent.click(trigger)

      await waitFor(() => expect(screen.getByRole('dialog')).toHaveStyle({ width: '400px' }))
      expect(trigger).toHaveAttribute('aria-expanded', 'true')
    })

    it('should portal the panel to document.body by default', async () => {
      const { container } = renderPopup()

      await userEvent.click(screen.getByRole('button', { name: 'Open' }))
      const dialog = screen.getByRole('dialog')

      expect(container).not.toContainElement(dialog)
      expect(document.body).toContainElement(dialog)
    })
  })
})
