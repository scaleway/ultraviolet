'use client'

import type { Box as NivoBox, ValueFormat } from '@nivo/core'
import { ResponsiveLine } from '@nivo/line'
import type { AllowedValue, LineSeries, LineSvgProps, Point } from '@nivo/line'
import type { ScaleSpec } from '@nivo/scales'
import { theme } from '@ultraviolet/themes'
import { useState } from 'react'
import type { ComponentProps } from 'react'
import { getLegendColor } from '../../../../helpers/legend'
import { getNivoTheme } from '../../../../helpers/nivoTheme'
import type { CommonProps } from '../../../../types'
import { CustomLegend } from './CustomLegend'
import { getMaxChartValue, getMinChartValue } from './helpers'
import type { Serie } from './helpers'
import { LineChartTooltip } from './Tooltip'

type LineChartProps = CommonProps & {
  height?: string | number
  margin?: NivoBox
  xScale?: ScaleSpec
  yScale?: ScaleSpec
  data?: Serie[]
  withLegend?: boolean
  tooltipFunction?: (props: {
    point: Point<LineSeries>
  }) => Partial<Pick<ComponentProps<typeof LineChartTooltip>, 'xFormatted' | 'yFormatted'>>
  axisFormatters?: Partial<
    Record<'bottom' | 'left' | 'right' | 'top', ComponentProps<typeof CustomLegend>['axisTransformer']>
  >
  pointFormatters?: Partial<Record<'x' | 'y', ValueFormat<AllowedValue>>>
  tickValues?: Partial<Record<'bottom' | 'left' | 'right' | 'top', number | string>>
  chartProps?: Partial<LineSvgProps<LineSeries>>
}

const DEFAULT_MARGIN = { bottom: 50, left: 60, right: 25, top: 50 }
const DEFAULT_XSCALE: LineChartProps['xScale'] = {
  format: '%Y-%m-%dT%H:%M:%S%Z', // 2021-08-30T02:56:07Z
  precision: 'minute',
  type: 'time',
  useUTC: false,
}
const DEFAULT_YSCALE: LineChartProps['yScale'] = { type: 'linear' }
const DEFAULT_CHARTPROPS = {}

const createCustomTooltip =
  (tooltipFunction?: LineChartProps['tooltipFunction']) => (props: { point: Point<LineSeries> }) => {
    const customProps = tooltipFunction ? tooltipFunction(props) : {}

    return (
      <LineChartTooltip point={props.point} xFormatted={customProps.xFormatted} yFormatted={customProps.yFormatted} />
    )
  }

/**
 * LineChart component is a wrapper around Nivo's ResponsiveLine component used to display data in a line chart.
 * See https://nivo.rocks/line/ for more information.
 * @experimental This component is experimental and may be subject to breaking changes in the future.
 */
export const LineChart = ({
  height = '537px', // to maintain aspect ratio based on our standard 1074px width
  margin = DEFAULT_MARGIN,
  xScale = DEFAULT_XSCALE,
  yScale = DEFAULT_YSCALE,
  data,
  withLegend = false,
  tooltipFunction,
  axisFormatters,
  pointFormatters,
  tickValues,
  chartProps = DEFAULT_CHARTPROPS,
  className,
  id,
  style,
  'data-testid': dataTestId,
}: LineChartProps) => {
  const dataset = {
    datasets: data?.map(d => ({
      data: d.data,
      id: d.id,
      label: d?.['label'],
    })),
  }

  const [selected, setSelected] = useState<string[]>()
  // Default to every dataset being selected. Calculated during render so that it stays in sync with the data prop.
  const selectedOrDefault = selected ?? dataset.datasets?.map(({ id }, index) => `${id}${index}`)

  const finalData = dataset.datasets?.filter(({ id }, index) => selectedOrDefault?.includes(`${id}${index}`) ?? false)

  const localColors = getLegendColor(theme)

  const CustomTooltip = createCustomTooltip(tooltipFunction)

  return (
    <>
      <div className={className} id={id} style={{ height, ...style }}>
        <ResponsiveLine
          axisBottom={{
            format: axisFormatters?.bottom,
            tickPadding: 5,
            tickRotation: 0,
            tickSize: 5,
            tickValues: tickValues?.bottom,
          }}
          axisLeft={{
            format: axisFormatters?.left,
            tickPadding: 5,
            tickRotation: 0,
            tickSize: 5,
            tickValues: tickValues?.left,
          }}
          colors={localColors}
          curve="monotoneX"
          data={finalData ?? []}
          data-testid={dataTestId}
          margin={margin}
          pointSize={10}
          theme={getNivoTheme(theme)}
          tooltip={CustomTooltip}
          useMesh
          xFormat={pointFormatters?.x}
          xScale={xScale}
          yFormat={pointFormatters?.y}
          yScale={
            {
              max: getMaxChartValue(finalData),
              min: getMinChartValue(finalData),
              ...yScale,
            } as LineSvgProps<LineSeries>['yScale']
          }
          {...chartProps}
        />
      </div>
      {withLegend && (
        <CustomLegend
          axisTransformer={axisFormatters?.left}
          data={data}
          selected={selectedOrDefault ?? []}
          setSelected={setSelected}
        />
      )}
    </>
  )
}

LineChart.displayName = 'LineChart'
