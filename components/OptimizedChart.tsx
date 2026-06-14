import React, { useRef, useEffect } from 'react'
import { Chart, ChartConfiguration } from 'chart.js'

interface OptimizedChartProps {
  config: ChartConfiguration
}

const OptimizedChart: React.FC<OptimizedChartProps> = ({ config }) => {
  const chartRef = useRef<HTMLCanvasElement | null>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
      chartInstance.current = new Chart(chartRef.current, config)
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [config])

  return <canvas ref={chartRef} />
}

export default OptimizedChart

