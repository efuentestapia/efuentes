import React from 'react';
import { Scatter } from 'react-chartjs-2';
import { Chart as ChartJS, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

interface ContextualAnalysisChartProps {
  data: { word: string; x: number; y: number }[];
}

const ContextualAnalysisChart: React.FC<ContextualAnalysisChartProps> = ({ data }) => {
  const chartData = {
    datasets: [
      {
        label: 'Word Embeddings',
        data: data.map(item => ({ x: item.x, y: item.y })),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Contextual Analysis',
      },
    },
    scales: {
      x: {
        type: 'linear' as const,
        position: 'bottom' as const,
      },
      y: {
        type: 'linear' as const,
        position: 'left' as const,
      },
    },
  };

  return <Scatter data={chartData} options={options} />;
};

export default ContextualAnalysisChart;

