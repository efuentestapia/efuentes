import React, { useRef, useEffect } from 'react'
import { Chart, ChartConfiguration } from 'chart.js/auto'

interface OptimizedChartProps {
  config: ChartConfiguration
  width?: number
  height?: number
}

const OptimizedChart: React.FC<OptimizedChartProps> = ({ config, width = 400, height = 200 }) => {
  const chartRef = useRef<HTMLCanvasElement | null>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
      const ctx = chartRef.current.getContext('2d')
      if (ctx) {
        chartInstance.current = new Chart(ctx, config)
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [config])

  return <canvas ref={chartRef} width={width} height={height} />
}

export default OptimizedChart

