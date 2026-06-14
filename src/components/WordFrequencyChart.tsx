import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface WordFrequencyChartProps {
  data: { word: string; frequency: number }[];
}

const WordFrequencyChart: React.FC<WordFrequencyChartProps> = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.word),
    datasets: [
      {
        label: 'Word Frequency',
        data: data.map(item => item.frequency),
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
        text: 'Word Frequency Analysis',
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

export default WordFrequencyChart;

