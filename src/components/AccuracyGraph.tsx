import React from 'react';
import { Line } from 'react-chartjs-2';

interface AccuracyGraphProps {
  accuracyData: number[];
}

const AccuracyGraph: React.FC<AccuracyGraphProps> = ({ accuracyData }) => {
  const data = {
    labels: accuracyData.map((_, index) => index + 1),
    datasets: [
      {
        label: 'Typing Accuracy (%)',
        data: accuracyData,
        fill: false,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time (seconds)',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Accuracy (%)',
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div className="w-full h-64">
      <Line data={data} options={options} />
    </div>
  );
};

export default AccuracyGraph;