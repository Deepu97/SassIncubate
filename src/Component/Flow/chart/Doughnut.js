import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Paper, Typography } from '@mui/material';
import { Chart as ChartJS, CategoryScale, ArcElement, Tooltip, Legend } from 'chart.js';

// Register necessary components for Doughnut chart
ChartJS.register(CategoryScale, ArcElement, Tooltip, Legend);

const DoughnutChartComponent = () => {
  const data = {
    labels: ['Sent', 'Delivered', 'Failed'],
    datasets: [
      {
        label: 'SMS Status',
        data: [3000, 1500, 500], // Sample data
        backgroundColor: [
          'rgb(153,102,255)',
          'rgb(75,192,192)',
          'rgb(255,99,132)',
        ],
        borderColor: [
          'rgb(153,102,255)',
          'rgb(75,192,192)',
          'rgb(255,99,132)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            return `${tooltipItem.label}: ${tooltipItem.raw}`;
          },
        },
      },
    },
  };

  return (
    <Paper style={{ padding: '24px', borderRadius: '16px', boxShadow: 'rgba(145, 158, 171, 0.16) 0px 1px 2px 0px' }}>
      <Typography variant="h6" gutterBottom>
       Messages Delivery Status
      </Typography>
      <Doughnut data={data} options={options} />
    </Paper>
  );
};

export default DoughnutChartComponent;
