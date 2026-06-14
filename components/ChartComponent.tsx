import React from 'react';
import { Chart } from 'react-chartjs-2';
import { ChartConfiguration } from 'chart.js';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface ChartComponentProps {
  config: ChartConfiguration;
}

const ChartComponent: React.FC<ChartComponentProps> = ({ config }) => {
  return (
    <div className="w-full h-full min-h-[300px]">
      <Chart {...config} />
    </div>
  );
};

export default ChartComponent;

