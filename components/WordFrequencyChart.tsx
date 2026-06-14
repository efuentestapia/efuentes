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
        label: 'Frecuencia de palabras',
        data: data.map(item => item.frequency),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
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
        text: 'Frecuencia de Palabras en el Texto Bíblico',
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Frecuencia: ${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Frecuencia',
          font: {
            size: 14,
          },
        },
      },
      x: {
        title: {
          display: true,
          text: 'Palabras',
          font: {
            size: 14,
          },
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

export default WordFrequencyChart;

