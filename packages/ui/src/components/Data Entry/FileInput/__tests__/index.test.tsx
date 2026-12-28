// oxlint-disable typescript/no-unsafe-type-assertion
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { FileInput } from '..'
import { renderWithTheme } from '../../../../__tests__/helpers'
import { defaultFiles } from '../__mock__/mockFile'

describe('fileInput', () => {
  beforeEach(() => {
    // jsdom doesn't implement URL.createObjectURL and vitest's fallback breaks with jsdom 30.1.0
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock')
  })

  it('renders correctly', () => {
    const { asFragment } = renderWithTheme(<FileInput helper="helper" label="label" title="title" />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly as an overlay', () => {
    const { asFragment } = renderWithTheme(
      <FileInput label="label" title="title" variant="overlay">
        test
      </FileInput>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly small', () => {
    const { asFragment } = renderWithTheme(<FileInput label="label" size="small" title="title" />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with multiple and list', () => {
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} multiple>
        <FileInput.List />
      </FileInput>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with multiple and list - empty', () => {
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" multiple>
        <FileInput.List />
      </FileInput>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with bottom', () => {
    const { asFragment } = renderWithTheme(<FileInput aria-label="label" bottom={<FileInput.List />} />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly disabled', () => {
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" disabled>
        <FileInput.Button data-testid="button">Disabled button</FileInput.Button>
      </FileInput>,
    )

    expect(screen.getByTestId('button')).toBeDisabled()
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with error', () => {
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} disabled error="error">
        <FileInput.Button data-testid="button">Disabled button</FileInput.Button>
      </FileInput>,
    )

    expect(screen.getByTestId('button')).toBeDisabled()
    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly onChange', async () => {
    const onChange = vi.fn()
    const onDelete = vi.fn()

    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} multiple onChange={onChange}>
        <FileInput.List onDelete={onDelete} />
      </FileInput>,
    )

    const soundMp3File = screen.getByTestId('sound.mp3')
    const closeButton = screen.getByTestId('remove-sound.mp3')

    expect(soundMp3File).toBeInTheDocument()

    await userEvent.click(closeButton)

    expect(soundMp3File).not.toBeInTheDocument()
    expect(onDelete).toHaveBeenCalledTimes(1)

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly onChangeFiles', async () => {
    const onChange = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} multiple onChangeFiles={onChange}>
        <FileInput.List />
      </FileInput>,
    )

    const soundMp3File = screen.getByTestId('sound.mp3')
    const closeButton = screen.getByTestId('remove-sound.mp3')

    expect(soundMp3File).toBeInTheDocument()

    await userEvent.click(closeButton)

    expect(soundMp3File).not.toBeInTheDocument()
    expect(onChange).toHaveBeenCalled()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should work correctly with listLimit', async () => {
    const onChange = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} multiple onChangeFiles={onChange}>
        <FileInput.List limit={3} textLimit="see all" />
      </FileInput>,
    )

    const nonOverflowedElement = screen.getByTestId('sound.mp3')

    expect(screen.queryByTestId('video.mp4')).not.toBeInTheDocument()
    expect(nonOverflowedElement).toBeInTheDocument()

    const seeAllButton = screen.getByTestId('see-all')
    await userEvent.click(seeAllButton)

    expect(screen.getByTestId('video.mp4')).toBeInTheDocument()
    expect(nonOverflowedElement).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly with FileInput.Button', () => {
    const onChange = vi.fn()

    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" defaultFiles={defaultFiles} multiple onChangeFiles={onChange}>
        <FileInput.List />
        <FileInput.Button>button</FileInput.Button>
      </FileInput>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('should throw error with FileInput.Button outside of FileInput', () => {
    expect(() => render(<FileInput.Button>button</FileInput.Button>)).toThrow(
      'FileInputContext should be inside FileInput to work properly.',
    )
  })

  it('should work with function children and title', () => {
    const onChange = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput
        aria-label="label"
        defaultFiles={defaultFiles}
        multiple
        onChangeFiles={onChange}
        title={(inputId, inputRef) => (
          <>
            <FileInput.List />
            <label htmlFor={inputId}>title</label>
            <button onClick={() => inputRef.current?.click()} type="button">
              button
            </button>
          </>
        )}
      >
        {(inputId, inputRef) => (
          <>
            <label htmlFor={inputId}>title</label>
            <button onClick={() => inputRef.current?.click()} type="button">
              button
            </button>
          </>
        )}
      </FileInput>,
    )

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly ondrop, ondrag', () => {
    const onChange = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput
        aria-label="label"
        defaultFiles={defaultFiles}
        multiple
        onChangeFiles={onChange}
        title="dragging"
        variant="overlay"
      >
        <FileInput.List />
        nodrag
      </FileInput>,
    )

    const defaultcontent = screen.getByText('nodrag')
    const dragContainer = screen.getByTestId('drag-container')
    fireEvent.dragOver(dragContainer)
    fireEvent.drop(dragContainer)

    expect(defaultcontent).toBeVisible()

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders correctly when drag and drop disabled', () => {
    const onChange = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput
        aria-label="label"
        defaultFiles={defaultFiles}
        multiple
        onChangeFiles={onChange}
        title="dragging"
        variant="overlay"
        disabledDragndrop
      >
        <FileInput.List />
        nodrag
      </FileInput>,
    )

    const defaultcontent = screen.getByText('nodrag')
    fireEvent.dragOver(defaultcontent)

    expect(defaultcontent).toBeVisible()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should handle drag state in dropzone variant', () => {
    const { asFragment } = renderWithTheme(<FileInput aria-label="label" title="upload files" variant="dropzone" />)

    const dropzoneElement = screen.getByTestId('drag-container')
    fireEvent.dragOver(dropzoneElement)
    fireEvent.drop(dropzoneElement)

    expect(asFragment()).toMatchSnapshot()
  })

  it('should handle adding a file when selecting via the hidden file input', async () => {
    const onChangeFiles = vi.fn()
    const { asFragment } = renderWithTheme(
      <FileInput aria-label="label" data-testid="test" onChangeFiles={onChangeFiles}>
        <FileInput.List />
      </FileInput>,
    )

    const input = screen.getByTestId('test')

    const file = new File(['hello'], 'upload.png', { type: 'application/pdf' })
    await userEvent.upload(input, file)

    expect(onChangeFiles).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ name: 'upload.png' })]),
    )

    const added = screen.getByTestId('upload.png')

    expect(added).toBeInTheDocument()

    expect(asFragment()).toMatchSnapshot()
  })

  it('should add a file with drag and drop', () => {
    const onChangeFiles = vi.fn()
    renderWithTheme(
      <FileInput accept="image/*" aria-label="label" onChangeFiles={onChangeFiles}>
        <FileInput.List />
      </FileInput>,
    )

    const dropzone = screen.getByTestId('drag-container')
    const file = new File(['dnd'], 'dnd.png', { type: 'image/png' })

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ name: 'dnd.png' })]))

    const added = screen.getByTestId('dnd.png')

    expect(added).toBeInTheDocument()
  })

  it('should add a file with drag and drop which when accept is defined', () => {
    const onChangeFiles = vi.fn()
    renderWithTheme(<FileInput accept="image/*" aria-label="label" onChangeFiles={onChangeFiles} />)

    const dropzone = screen.getByTestId('drag-container')
    const file = new File(['dnd'], 'dnd.png', { type: 'image/png' })
    const filePdf = new File(['not-added'], 'not-added.pdf', {
      type: 'application/pdf',
    })

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ name: 'dnd.png' })]))

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [filePdf],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).not.toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ name: 'not-added.pdf' })]),
    )
  })

  it('should add a file with drag and drop which when accept is defined and precise', () => {
    const onChangeFiles = vi.fn()
    renderWithTheme(<FileInput accept=".mp3, image/png" aria-label="label" onChangeFiles={onChangeFiles} />)

    const dropzone = screen.getByTestId('drag-container')
    const file = new File(['dnd'], 'dnd.png', { type: 'image/png' })
    const fileJpg = new File(['dnd'], 'dnd.jpg', { type: 'image/jpg' })
    const filePdf = new File(['not-added'], 'not-added.pdf', {
      type: 'application/pdf',
    })
    const filemp3 = new File(['added'], 'added.mp3', {
      type: 'audio/mpeg',
    })

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ name: 'dnd.png' })]))

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [filePdf],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).not.toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ name: 'not-added.pdf' })]),
    )

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [fileJpg],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [filemp3],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).not.toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ name: 'dnd.jpg' }),
        expect.objectContaining({ name: 'added.mp3' }),
      ]),
    )
  })

  it('should add a file with drag and drop which when accept but not valid', () => {
    const onChangeFiles = vi.fn()
    renderWithTheme(<FileInput accept=" " aria-label="label" onChangeFiles={onChangeFiles} />)

    const dropzone = screen.getByTestId('drag-container')
    const file = new File(['dnd'], 'dnd.png', { type: 'image/png' })

    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [file],
        items: [],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    expect(onChangeFiles).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ name: 'dnd.png' })]))
  })

  it('should use provided id prop', () => {
    const customId = 'custom-file-input-id'
    const label = 'Select files'
    renderWithTheme(<FileInput id={customId} label={label} title="title" />)

    const inputElement = screen.getByLabelText(label)

    expect(inputElement).toHaveAttribute('id', customId)
  })

  it('should use generated id when no id prop provided', () => {
    const label = 'Select files'
    renderWithTheme(<FileInput label={label} title="title" />)

    const inputElement = screen.getByLabelText(label)

    expect(inputElement).toHaveAttribute('id')
  })

  it('should add files from dropped directory with allowDirectories', async () => {
    class MockDataTransfer {
      readonly #files: File[] = []

      public get items() {
        return {
          add: (file: File) => {
            this.#files.push(file)
          },
        }
      }

      public get files(): FileList {
        return this.#files as unknown as FileList
      }
    }
    Object.defineProperty(globalThis, 'DataTransfer', {
      value: MockDataTransfer,
      writable: true,
    })

    const onChangeFiles = vi.fn()
    renderWithTheme(
      <FileInput
        aria-label="label"
        onChangeFiles={onChangeFiles}
        allowDirectories
        bottom={<FileInput.List />}
        size="small"
        title="title"
      />,
    )

    const dirFile = new File(['content1'], 'dir/file1.png', { type: 'image/png' })
    let callCount = 0
    const dirFileEntry = {
      isFile: true,
      isDirectory: false,
      file: (success: (file: File) => void) => success(dirFile),
    } as unknown as FileSystemFileEntry
    const directoryEntry = {
      isFile: false,
      isDirectory: true,
      name: 'dir',
      createReader: () => ({
        readEntries: (resolve: (entries: FileSystemEntry[]) => void) => {
          if (callCount === 0) {
            callCount += 1
            resolve([dirFileEntry])
          } else {
            resolve([])
          }
        },
      }),
    } as unknown as FileSystemDirectoryEntry
    const dirItem = {
      kind: 'file',
      type: dirFile.type,
      webkitGetAsEntry: () => directoryEntry,
    } as unknown as DataTransferItem

    const singleFile = new File(['content2'], 'single.png', { type: 'image/png' })
    const singleFileEntry = {
      isFile: true,
      isDirectory: false,
      file: (success: (file: File) => void) => success(singleFile),
    } as unknown as FileSystemFileEntry
    const singleItem = {
      kind: 'file',
      type: singleFile.type,
      webkitGetAsEntry: () => singleFileEntry,
    } as unknown as DataTransferItem

    const dropzone = screen.getByRole('button', { name: 'title' })
    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [dirFile, singleFile],
        items: [dirItem, singleItem],
        types: ['Files'],
      },
    } as unknown as DragEvent)

    await waitFor(() => {
      expect(onChangeFiles).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ name: 'dir/file1.png' }),
          expect.objectContaining({ name: 'single.png' }),
        ]),
      )
    })
  })
})
