import React from 'react';
import { ChartConfiguration } from 'chart.js';
import ChartComponent from './ChartComponent';

interface ReadingTrendsChartProps {
  data: { date: string; chaptersRead: number }[];
}

const ReadingTrendsChart: React.FC<ReadingTrendsChartProps> = ({ data }) => {
  const config: ChartConfiguration = {
    type: 'line',
    data: {
      labels: data.map(item => item.date),
      datasets: [{
        label: 'Capítulos Leídos',
        data: data.map(item => item.chaptersRead),
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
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
          text: 'Tendencias de Lectura'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Capítulos Leídos'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Fecha'
          }
        }
      }
    }
  };

  return <ChartComponent config={config} />;
};

export default ReadingTrendsChart;

