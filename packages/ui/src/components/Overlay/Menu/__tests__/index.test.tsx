import { fireEvent, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { Menu } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'
import { Modal } from '../../Modal'
import { Popover } from '../../Popover'

const disclosure = <button type="button">Menu</button>

describe('menu', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterAll(() => {
    vi.restoreAllMocks()
  })

  it('renders with disclosure not a function', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={disclosure}>
        <Menu.Item>Menu.Item should not be visible in test</Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with visible=false', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure}>
        <Menu.Item>Menu.Item should not be visible in test</Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  describe('focus management', () => {
    it('closes nested menus when Tab moves focus out', async () => {
      renderWithTheme(
        <>
          <Menu disclosure={() => disclosure}>
            <Menu disclosure={<Menu.Item>Submenu</Menu.Item>} triggerMethod="click">
              <Menu.Item>Nested item</Menu.Item>
            </Menu>
          </Menu>
          <button type="button">Next</button>
        </>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Submenu' }))
      await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Nested item' })).toHaveFocus())

      await userEvent.tab()

      expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()

      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    })

    it('closes on focus out when there are no nested menus', async () => {
      renderWithTheme(
        <>
          <Menu disclosure={() => disclosure}>
            <Menu.Item>Menu item</Menu.Item>
          </Menu>
          <button type="button">Outside</button>
        </>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Menu item' })).toHaveFocus())

      screen.getByRole('button', { name: 'Outside' }).focus()

      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    })

    it('closes the menu when a modal opened from an item takes focus', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
            <button type="button">In Modal</button>
          </Modal>
        </Menu>,
      )

      const trigger = screen.getByRole('button', { name: 'Menu' })
      await userEvent.click(trigger)
      const menu = screen.getByRole('menu')
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open modal' }))

      expect(screen.getByRole('button', { name: 'In Modal' })).toHaveFocus()
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
      // Still mounted (so the Modal it renders stays alive) but hidden and inert.
      expect(menu).toBeInTheDocument()
      expect(menu).not.toBeVisible()
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())
      await waitFor(() => expect(trigger).toHaveFocus())

      expect(trigger).toHaveAttribute('aria-expanded', 'false')

      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    })

    it('does not release the menu when a modal nested in another modal closes', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Modal disclosure={<Menu.Item>Open outer</Menu.Item>}>
            <button type="button">In outer</button>
            <Modal disclosure={<button type="button">Open inner</button>}>
              <button type="button">In inner</button>
            </Modal>
          </Modal>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open outer' }))
      await userEvent.click(await screen.findByRole('button', { name: 'Open inner' }))

      expect(screen.getByRole('button', { name: 'In inner' })).toHaveFocus()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('button', { name: 'In inner' })).not.toBeInTheDocument())

      expect(screen.getByRole('button', { name: 'In outer' })).toBeVisible()
      expect(screen.getByRole('button', { name: 'Open inner' })).toHaveFocus()
    })

    it('keeps the menu hidden while it exits after a modal closes', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
            <button type="button">In Modal</button>
          </Modal>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      const panel = screen.getByRole('dialog')
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open modal' }))
      await waitFor(() => expect(panel).not.toBeVisible())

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
    })

    it('does not steal the focus back from a modal opened by the item', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure} visible>
          <Menu.Item>Item</Menu.Item>
          <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
            <button type="button">In Modal</button>
          </Modal>
        </Menu>,
      )

      const item = screen.getByRole('menuitem', { name: 'Open modal' })
      await userEvent.click(item)

      const inModal = screen.getByRole('button', { name: 'In Modal' })
      await waitFor(() => expect(inModal).toHaveFocus())

      // The list navigation click handler can run after the dialog took focus
      // (Storybook flushes effects synchronously): it must not steal it back.
      fireEvent.click(item)

      expect(inModal).toHaveFocus()
    })
  })

  it('renders with Menu.Item', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} visible>
        <Menu.Item>Menu.Item</Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with Menu.Group', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} visible>
        <Menu.Group label="Group">
          <Menu.Item>Menu.Item</Menu.Item>
        </Menu.Group>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with Menu.Group and labelDescription', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} visible>
        <Menu.Group label="Group" labelDescription="This is a description">
          <Menu.Item>Menu.Item</Menu.Item>
        </Menu.Group>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with Menu.ItemLink', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} visible>
        <Menu.Item href="/link">Menu.Item as Link</Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it(`renders with triggerMethod "hover"`, async () => {
    renderWithTheme(
      <Menu disclosure={() => disclosure} triggerMethod="hover">
        <Menu.Item href="/link">Menu.Item as Link</Menu.Item>
      </Menu>,
    )

    const disclosureMenu = screen.getByRole('button', { name: 'Menu' })
    await userEvent.hover(disclosureMenu)
    await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())

    const menu = screen.getByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())

    const menuItem = screen.getByRole<HTMLLinkElement>('menuitem')
    await userEvent.hover(menuItem)

    expect(menu).toBeVisible()

    await userEvent.unhover(menuItem)
    await userEvent.unhover(menu)

    await waitFor(() => expect(menu).not.toBeVisible())
  })

  it('renders with Menu.ItemLink & Menu.Item disabled', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} visible>
        <Menu.Item disabled>Menu.Item disabled</Menu.Item>
        <Menu.Item disabled href="/link">
          Menu.Item Link disabled
        </Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('disclosure Component render with function disclosure', async () => {
    renderWithTheme(
      <Menu disclosure={() => disclosure}>
        <Menu.Item href="/link">Menu.Item as Link</Menu.Item>
      </Menu>,
    )

    const menuButton = screen.getByRole('button')
    // Open and close
    await userEvent.click(menuButton)
    await userEvent.click(menuButton)
  })

  it('disclosure Component render with function children', async () => {
    renderWithTheme(
      <Menu disclosure={() => disclosure}>
        {({ toggle }) => <Menu.Item onClick={toggle}>Menu.Item as Button with toggle</Menu.Item>}
      </Menu>,
    )
    const menuButton = screen.getByRole<HTMLButtonElement>('button')
    // Open Menu
    await userEvent.click(menuButton)

    const menuLink = screen.getByRole<HTMLLinkElement>('menuitem')
    await userEvent.click(menuLink)

    await waitFor(() => {
      expect(menuLink).not.toBeVisible()
    })

    await waitFor(() => {
      expect(menuButton.getAttribute('aria-expanded')).toBe('false')
    })
  })

  it('closes the menu when an item is clicked', async () => {
    renderWithTheme(
      <Menu disclosure={() => disclosure}>
        <Menu.Item>Test</Menu.Item>
      </Menu>,
    )
    const menuButton = screen.getByRole<HTMLButtonElement>('button')
    // Open Menu
    await userEvent.click(menuButton)
    const dialog = screen.getByRole('dialog')

    await waitFor(() => {
      expect(dialog).toBeVisible()
    })

    const item = screen.getByRole<HTMLButtonElement>('menuitem')
    await userEvent.click(item)

    await waitFor(() => {
      expect(dialog).not.toBeVisible()
    })
  })

  it('should search on simple childs', async () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} searchable>
        <Menu.Item>Disk</Menu.Item>
        <Menu.Item>Ram</Menu.Item>
      </Menu>,
    )
    const menuButton = screen.getByRole<HTMLButtonElement>('button')
    // Open Menu
    await userEvent.click(menuButton)
    const dialog = screen.getByRole('dialog')

    await waitFor(() => {
      expect(dialog).toBeVisible()
    })

    expect(asFragment()).toMatchSnapshot()

    const searchInput = screen.getByRole<HTMLInputElement>('textbox')
    await userEvent.type(searchInput, 'Disk')

    const items = screen.getAllByRole<HTMLButtonElement>('menuitem')

    expect(items).toHaveLength(1)
    expect(items[0]).toHaveTextContent('Disk')
  })

  it('should search on simple complex childs', async () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} searchable>
        <Menu.Item>
          <div>
            <div>Volume type:</div>
            <div>Disk</div>
          </div>
        </Menu.Item>
        <Menu.Item>
          <div>
            <div>Memory type:</div>
            <div>Ram</div>
          </div>
        </Menu.Item>
      </Menu>,
    )
    const menuButton = screen.getByRole<HTMLButtonElement>('button')
    // Open Menu
    await userEvent.click(menuButton)
    const dialog = screen.getByRole('dialog')

    await waitFor(() => {
      expect(dialog).toBeVisible()
    })

    expect(asFragment()).toMatchSnapshot()

    const searchInput = screen.getByRole<HTMLInputElement>('textbox')
    await userEvent.type(searchInput, 'Disk')

    const items = screen.getAllByRole<HTMLButtonElement>('menuitem')

    expect(items).toHaveLength(1)
    expect(items[0]).toHaveTextContent('Disk')
  })

  it('should reset the search filter when closed and reopened', async () => {
    renderWithTheme(
      <Menu disclosure={() => disclosure} searchable>
        <Menu.Item>Disk</Menu.Item>
        <Menu.Item>Ram</Menu.Item>
      </Menu>,
    )
    const menuButton = screen.getByRole<HTMLButtonElement>('button')

    await userEvent.click(menuButton)
    await userEvent.type(screen.getByRole('textbox'), 'Disk')

    expect(screen.getAllByRole('menuitem')).toHaveLength(1)

    await userEvent.click(menuButton)
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    await userEvent.click(menuButton)
    await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible())

    expect(screen.getByRole('textbox')).toHaveValue('')
    expect(screen.getAllByRole('menuitem')).toHaveLength(2)
  })

  it('renders with footer', () => {
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} footer="Footer" visible>
        <Menu.Item>Not footer</Menu.Item>
      </Menu>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with rightComponent', async () => {
    const onClick = vi.fn()
    const onClickMenu = vi.fn()
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} footer="Footer" visible>
        <Menu.Item
          onClick={onClickMenu}
          rightComponent={
            <button onClick={onClick} type="button">
              click me
            </button>
          }
        >
          Not footer
        </Menu.Item>
      </Menu>,
    )

    const button = screen.getByRole('button', {
      name: 'click me',
    })
    await userEvent.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickMenu).toHaveBeenCalledTimes(0)
    expect(button).toBeVisible()

    await userEvent.click(screen.getByText('Not footer'))

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickMenu).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with rightComponent and link item', async () => {
    const onClick = vi.fn()
    const onClickMenu = vi.fn()
    const { asFragment } = renderWithTheme(
      <Menu disclosure={() => disclosure} footer="Footer" visible>
        <Menu.Item
          href="exemple.com"
          onClick={onClickMenu}
          rightComponent={
            <button onClick={onClick} type="button">
              click me
            </button>
          }
        >
          Not footer
        </Menu.Item>
      </Menu>,
    )

    const button = screen.getByRole('button', {
      name: 'click me',
    })
    await userEvent.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickMenu).toHaveBeenCalledTimes(0)
    expect(button).toBeVisible()

    await userEvent.click(screen.getByText('Not footer'))

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickMenu).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  describe('keyboard navigation', () => {
    it('renders with rightComponent and link item (keyboard navigation)', async () => {
      const onKeyDown = vi.fn()
      const onClickMenu = vi.fn()
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} footer="Footer" visible>
          <Menu.Item
            href="exemple.com"
            onClick={onClickMenu}
            rightComponent={
              <button onKeyDown={onKeyDown} type="button">
                click me
              </button>
            }
          >
            Not footer
          </Menu.Item>
        </Menu>,
      )

      const button = screen.getByRole('button', {
        name: 'click me',
      })
      await waitFor(() => expect(screen.getByRole('menuitem', { name: /Not footer/v })).toHaveFocus())
      await userEvent.click(button)

      expect(button).toHaveFocus()

      await userEvent.keyboard('[Space]')

      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(onClickMenu).toHaveBeenCalledTimes(0)
      expect(button).toBeVisible()

      await userEvent.keyboard('[Space]')

      expect(onKeyDown).toHaveBeenCalledTimes(2)

      await userEvent.click(screen.getByText('Not footer'))

      expect(onKeyDown).toHaveBeenCalledTimes(2)
      expect(onClickMenu).toHaveBeenCalledTimes(1)

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders with rightComponent  (keyboard navigation)', async () => {
      const onKeyDown = vi.fn()
      const onClickMenu = vi.fn()
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} footer="Footer" visible>
          <Menu.Item
            onClick={onClickMenu}
            rightComponent={
              <button onKeyDown={onKeyDown} type="button">
                click me
              </button>
            }
          >
            Not footer
          </Menu.Item>
        </Menu>,
      )

      const button = screen.getByRole('button', {
        name: 'click me',
      })
      await waitFor(() => expect(screen.getByRole('menuitem', { name: /Not footer/v })).toHaveFocus())
      await userEvent.click(button)

      expect(button).toHaveFocus()

      await userEvent.keyboard('[Enter]')

      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(onClickMenu).toHaveBeenCalledTimes(0)
      expect(button).toBeVisible()

      await userEvent.keyboard('[Space]')

      expect(onKeyDown).toHaveBeenCalledTimes(2)

      await userEvent.click(screen.getByText('Not footer'))

      expect(onKeyDown).toHaveBeenCalledTimes(2)
      expect(onClickMenu).toHaveBeenCalledTimes(1)

      expect(asFragment()).toMatchSnapshot()
    })
  })

  describe('nested menus', () => {
    it('renders nested', async () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} searchable>
          <Menu.Item borderless>Power on</Menu.Item>
          <Menu disclosure={<Menu.Item>SubMenu click</Menu.Item>} placement="right">
            <Menu.Item>hi!</Menu.Item>
          </Menu>
        </Menu>,
      )

      const menuButton = screen.getByRole<HTMLButtonElement>('button')
      // Open Menu
      await userEvent.click(menuButton)
      const dialog = screen.getByRole('dialog')

      await waitFor(() => {
        expect(dialog).toBeVisible()
      })

      const nestedElement = screen.getByRole('menuitem', { name: 'SubMenu click' })
      await userEvent.hover(nestedElement)

      expect(screen.getByRole('menuitem', { name: 'hi!' })).toBeVisible()

      expect(asFragment()).toMatchSnapshot()
    })

    it('parent menu should stay visible after opening nested menu', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu.Item>Item 1</Menu.Item>
          <Menu disclosure={<Menu.Item>SubMenu</Menu.Item>} placement="right">
            <Menu.Item>Nested Item</Menu.Item>
          </Menu>
          <Menu.Item>Item 2</Menu.Item>
        </Menu>,
      )

      const menuButton = screen.getByRole<HTMLButtonElement>('button')

      await userEvent.click(menuButton)
      const parentDialog = screen.getByRole('dialog')

      await waitFor(() => {
        expect(parentDialog).toBeVisible()
      })

      const nestedElement = screen.getByRole('menuitem', { name: 'SubMenu' })
      await userEvent.hover(nestedElement)

      expect(parentDialog).toBeVisible()
      expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeVisible()
      expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeVisible()
      expect(screen.getByRole('menuitem', { name: 'Nested Item' })).toBeVisible()
    })

    it('closes only the innermost menu on Escape', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu.Item>Item 1</Menu.Item>
          <Menu disclosure={<Menu.Item>SubMenu</Menu.Item>}>
            <Menu.Item>Nested Item</Menu.Item>
            <Menu disclosure={<Menu.Item>SubSubMenu</Menu.Item>}>
              <Menu.Item>Very nested Item</Menu.Item>
            </Menu>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      const parentDialog = screen.getByRole('dialog')

      await userEvent.hover(screen.getByRole('menuitem', { name: 'SubMenu' }))
      await userEvent.hover(await screen.findByRole('menuitem', { name: 'SubSubMenu' }))

      const veryNestedItem = await screen.findByRole('menuitem', { name: 'Very nested Item' })
      await waitFor(() => expect(veryNestedItem).toHaveFocus())

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Very nested Item' })).not.toBeInTheDocument())

      expect(screen.getByRole('menuitem', { name: 'Nested Item' })).toBeVisible()
      expect(parentDialog).toBeVisible()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Nested Item' })).not.toBeInTheDocument())

      expect(parentDialog).toBeVisible()

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(parentDialog).not.toBeInTheDocument())
    })

    it('can navigate with arrow keys', async () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu.Item borderless>Power on</Menu.Item>
          <Menu disclosure={<Menu.Item>SubMenu click</Menu.Item>} placement="right">
            <Menu.Item>hi!</Menu.Item>
          </Menu>
        </Menu>,
      )

      const menuButton = screen.getByRole<HTMLButtonElement>('button')
      // Open Menu
      await userEvent.click(menuButton)
      const dialog = screen.getByRole('dialog')

      await waitFor(() => {
        expect(dialog).toBeVisible()
      })

      const firstItem = screen.getByRole('menuitem', { name: 'Power on' })
      await waitFor(() => expect(firstItem).toHaveFocus())

      const nestedElement = screen.getByRole('menuitem', { name: 'SubMenu click' })
      await userEvent.keyboard('[ArrowDown]')

      expect(nestedElement).toHaveFocus()

      await userEvent.keyboard('[ArrowUp][ArrowUp]')

      expect(nestedElement).toHaveFocus()

      await userEvent.keyboard('[ArrowRight]')

      const nestedMenu = screen.getByRole('menuitem', { name: 'hi!' })
      await waitFor(() => expect(nestedMenu).toHaveFocus())
      await userEvent.keyboard('[ArrowLeft]')

      expect(nestedElement).toHaveFocus()
      expect(nestedMenu).not.toBeInTheDocument()
      expect(asFragment()).toMatchSnapshot()
    })

    it('uses placement right-start by default', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu disclosure={<Menu.Item>SubMenu</Menu.Item>}>
            <Menu.Item>Nested</Menu.Item>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'SubMenu' }))
      const nestedItem = await screen.findByRole('menuitem', { name: 'Nested' })

      expect(nestedItem.closest('[role="dialog"]')).toHaveAttribute('data-placement', 'right-start')
    })

    it('keeps the provided placement', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu disclosure={<Menu.Item>SubMenu</Menu.Item>} placement="bottom">
            <Menu.Item>Nested</Menu.Item>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'SubMenu' }))
      const nestedItem = await screen.findByRole('menuitem', { name: 'Nested' })

      expect(nestedItem.closest('[role="dialog"]')).toHaveAttribute('data-placement', 'bottom')
    })

    it('does not consider a menu inside a modal as nested', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
            <Menu disclosure={<button type="button">Inner menu</button>}>
              <Menu.Item>Inner item</Menu.Item>
            </Menu>
          </Modal>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open modal' }))

      const innerTrigger = screen.getByRole('button', { name: 'Inner menu' })
      await userEvent.hover(innerTrigger)

      expect(screen.queryByRole('menuitem', { name: 'Inner item' })).not.toBeInTheDocument()

      await userEvent.click(innerTrigger)
      const innerItem = await screen.findByRole('menuitem', { name: 'Inner item' })

      expect(innerItem).toBeVisible()
    })

    it('closes the whole menu tree when a modal opened from a nested item closes', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu disclosure={<Menu.Item>Submenu</Menu.Item>} triggerMethod="click">
            <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
              <button type="button">In Modal</button>
            </Modal>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Submenu' }))
      const parentPanel = screen.getByRole('menuitem', { name: 'Submenu' }).closest('[role="dialog"]')
      await userEvent.click(await screen.findByRole('menuitem', { name: 'Open modal' }))
      await waitFor(() => expect(screen.getByRole('button', { name: 'In Modal' })).toHaveFocus())

      // The whole menu tree, not only the submenu, is hidden while the dialog is open.
      expect(parentPanel).toHaveAttribute('hidden')
      expect(parentPanel).toHaveAttribute('inert')

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())
      await waitFor(() => expect(screen.queryAllByRole('menu')).toHaveLength(0))

      expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus()
    })
  })

  describe('placement', () => {
    it('renders top', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} placement="top" visible>
          <Menu.Item>top</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders bottom', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} placement="bottom" visible>
          <Menu.Item>bottom</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders left', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} placement="left" visible>
          <Menu.Item>left</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('renders right', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={() => disclosure} placement="right" visible>
          <Menu.Item>right</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })
  })

  describe('menu.Item', () => {
    it('render with default props', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={disclosure} visible>
          <Menu.Item>Default Props</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('render with sentiment danger', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={disclosure} visible>
          <Menu.Item sentiment="danger">Danger</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('render with disabled props', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={disclosure} visible>
          <Menu.Item disabled>Disabled Props</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('render with borderless props', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={disclosure} visible>
          <Menu.Item borderless>Borderless Props</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('render with active props', () => {
      const { asFragment } = renderWithTheme(
        <Menu disclosure={disclosure} visible>
          <Menu.Item active>Active Props</Menu.Item>
        </Menu>,
      )

      expect(asFragment()).toMatchSnapshot()
    })

    it('ignores the deprecated hideOnClick prop', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu.Item hideOnClick>Should Hide</Menu.Item>
        </Menu>,
      )
      const menuButton = screen.getByRole<HTMLButtonElement>('button')
      // Open Menu
      await userEvent.click(menuButton)
      const menu = screen.getByRole('menu')

      await waitFor(() => {
        expect(menu).toBeVisible()
      })

      await userEvent.click(screen.getByRole<HTMLLinkElement>('menuitem', { name: 'Should Hide' }))
      await waitFor(() => {
        expect(menu).not.toBeVisible()
      })
    })
  })

  describe('item click', () => {
    it('keeps the parent menu open when clicking a submenu trigger', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu disclosure={<Menu.Item>Submenu</Menu.Item>} triggerMethod="click">
            <Menu.Item>Nested item</Menu.Item>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Submenu' }))

      const nestedItem = await screen.findByRole('menuitem', { name: 'Nested item' })

      expect(nestedItem).toBeVisible()
      // The parent menu stays open.
      expect(screen.getByRole('menuitem', { name: 'Submenu' })).toBeVisible()
    })

    it('closes every menu level when clicking a leaf item inside a nested menu', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Menu disclosure={<Menu.Item>Submenu</Menu.Item>} triggerMethod="click">
            <Menu.Item>Nested item</Menu.Item>
          </Menu>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Submenu' }))
      await userEvent.click(await screen.findByRole('menuitem', { name: 'Nested item' }))

      await waitFor(() => expect(screen.queryAllByRole('menu')).toHaveLength(0))

      expect(screen.queryByRole('menuitem', { name: 'Submenu' })).not.toBeInTheDocument()
    })

    it('keeps a controlled menu open when an item is clicked', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure} visible>
          <Menu.Item>Controlled item</Menu.Item>
        </Menu>,
      )

      const item = screen.getByRole('menuitem', { name: 'Controlled item' })
      await userEvent.click(item)

      expect(item).toBeVisible()
    })

    it('keeps the menu open when a menu item opens a popover', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure}>
          <Popover content={<div>Popover content</div>} title="Popover">
            <Menu.Item>Open popover</Menu.Item>
          </Popover>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
      await userEvent.click(screen.getByRole('menuitem', { name: 'Open popover' }))

      await waitFor(() => expect(screen.getByText('Popover content')).toBeVisible())
      // The popover focus trap hides the rest of the page from the accessibility
      // tree, so query the menu directly in the DOM to prove it is still open.
      const menu = document.querySelector('[role="menu"]')

      expect(menu).toBeVisible()

      await userEvent.click(screen.getByRole('button', { name: 'close popover Popover' }))
      await waitFor(() => expect(screen.queryByText('Popover content')).not.toBeInTheDocument())

      expect(screen.getByRole('menu')).toBeVisible()
    })

    it('shows a controlled menu again after its modal closes', async () => {
      renderWithTheme(
        <Menu disclosure={() => disclosure} visible>
          <Modal disclosure={<Menu.Item>Open modal</Menu.Item>}>
            <button type="button">In Modal</button>
          </Modal>
        </Menu>,
      )

      await userEvent.click(screen.getByRole('menuitem', { name: 'Open modal' }))
      await waitFor(() => expect(screen.getByRole('button', { name: 'In Modal' })).toHaveFocus())

      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(screen.queryByRole('button', { name: 'In Modal' })).not.toBeInTheDocument())

      await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())

      expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true')
    })
  })
})
