import React from 'react';
import { ChartConfiguration } from 'chart.js';
import ChartComponent from './ChartComponent';

interface WordFrequencyChartProps {
  data: { word: string; frequency: number }[];
}

const WordFrequencyChart: React.FC<WordFrequencyChartProps> = ({ data }) => {
  const config: ChartConfiguration = {
    type: 'bar',
    data: {
      labels: data.map(item => item.word),
      datasets: [{
        label: 'Frecuencia',
        data: data.map(item => item.frequency),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        title: {
          display: true,
          text: 'Frecuencia de Palabras'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Frecuencia'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Palabras'
          }
        }
      }
    }
  };

  return <ChartComponent config={config} />;
};

export default WordFrequencyChart;

