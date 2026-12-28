import type { ResponsiveTreeMapHtml } from '@nivo/treemap'
import { screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TreeMapChart } from '..'
import { renderWithTheme } from '../../../../../__tests__/helpers'
import { treeMapChartSimpleData, treeMapChartWithCustomContentData } from '../__stories__/mockData'
import type { DataType } from '../types'

type MockedNodeType = {
  color: string
  data: DataType
  height: number
  onMouseEnter: () => void
  onMouseLeave: () => void
  onMouseMove: () => void
  width: number
  x: number
  y: number
}

type MockedResponsiveTreeMapHtmlType = {
  data: DataType
  tooltip?: (props: { node: MockedNodeType }) => ReactNode
  label?: (node: { data: DataType; id: string }) => string | ReactNode
}

// ResponsiveTreeMapHtml is mocked because Nivo's HTML rendering doesn't produce an output
// in jsdom | happy-dom. The actual component relies on DOM measurements and complex calculations
// that don't work properly in tests.
// This mock renders a simplified but predictable structure that represents the data
// accurately for snapshot testing
vi.mock(import('@nivo/treemap'), () => ({
  // Nivo's component is generic (<Datum extends object>); our mock narrows the props to DataType,
  // which can't satisfy the real signature, so the cast is needed only at this boundary.
  ResponsiveTreeMapHtml: (({ data, tooltip, label }: MockedResponsiveTreeMapHtmlType) => {
    const [hoveredNode, setHoveredNode] = useState<MockedNodeType | null>(null)

    const { children } = data

    return (
      <>
        <div data-testid="treemap-mock" style={{ height: '500px', position: 'relative', width: '1000px' }}>
          {children?.map((child: DataType, index: number) => {
            const mockNode = {
              color: '#641cb3',
              data: child,
              height: 100,
              onMouseEnter: () => setHoveredNode(mockNode),
              onMouseLeave: () => setHoveredNode(null),
              onMouseMove: () => {},
              width: 100,
              x: index * 100,
              y: 0,
            }

            const labelContent = label ? label({ data: child, id: child.id }) : child.content

            return (
              <div
                data-testid={`node.${child.id}`}
                key={child.id}
                onMouseEnter={mockNode.onMouseEnter}
                onMouseLeave={mockNode.onMouseLeave}
                style={{
                  background: mockNode.color,
                  height: mockNode.height,
                  left: mockNode.x,
                  position: 'absolute',
                  top: mockNode.y,
                  width: mockNode.width,
                }}
              >
                <span>{labelContent}</span>
              </div>
            )
          })}
        </div>
        {/* Render tooltip when a node is hovered */}
        {hoveredNode && tooltip?.({ node: hoveredNode })}
      </>
    )
  }) as unknown as typeof ResponsiveTreeMapHtml,
}))

describe('treeMapChart', () => {
  it('renders correctly with data', () => {
    const { asFragment } = renderWithTheme(<TreeMapChart data={treeMapChartSimpleData} />, 'light')

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders complex content with React components', () => {
    const { asFragment } = renderWithTheme(<TreeMapChart data={treeMapChartWithCustomContentData} />, 'light')

    expect(asFragment()).toMatchSnapshot()
  })

  it('renders with custom height', () => {
    const { container } = renderWithTheme(<TreeMapChart data={treeMapChartSimpleData} height="400px" />, 'light')

    const chartContainer = container.querySelector('[style*="height"]')

    expect(chartContainer).toHaveStyle({ height: '400px' })
  })

  it('renders with custom tooltip function', async () => {
    const tooltipFunction = vi.fn(data => ({
      content: `Custom: ${data.content}`,
      value: data.value * 2,
    }))

    const { container } = renderWithTheme(
      <TreeMapChart data={treeMapChartSimpleData} tooltipFunction={tooltipFunction} />,
      'light',
    )

    // Find the first node element (treemap node)
    const node = container.querySelector('[data-testid^="node."]')

    expect(node).toBeInTheDocument()

    // Hover over the node to trigger tooltip
    await userEvent.hover(node!)

    // Verify tooltip function was called
    expect(tooltipFunction).toHaveBeenCalled()
    expect(tooltipFunction).toHaveBeenCalledWith(expect.objectContaining(treeMapChartSimpleData.children[0]))

    // Check that tooltip is visible with custom content
    expect(screen.getByText(/Custom: Compute/iu)).toBeInTheDocument()
    expect(screen.getByText(/20/iu)).toBeInTheDocument() // value * 2
  })
})
