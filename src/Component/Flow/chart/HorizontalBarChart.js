import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Paper, Typography } from '@mui/material';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const HorizontalBarChart = () => {
  const data = {
    labels: ['USA', 'Canada', 'UK', 'Germany', 'France', 'Japan', 'Australia'],
    datasets: [
      {
        label: 'Conversion Rate (%)',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: 'rgb(255,188,51)',
        borderColor: 'rgb(255,188,51)',
        borderWidth: 1,
        borderRadius: 10,  // Set border radius for bars
        barPercentage: 0.8, // Adjust the width of the bars
      },
    ],
  };

  const options = {
    indexAxis: 'y', // This will make the bar chart horizontal
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Conversion Rates',
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            return `${tooltipItem.dataset.label}: ${tooltipItem.raw}%`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <Paper style={{ padding: '24px', borderRadius: '16px', boxShadow: 'rgba(145, 158, 171, 0.16) 0px 1px 2px 0px' }}>
      <Typography variant="h6" gutterBottom>
        Conversion Rates by Country
      </Typography>
      <Bar data={data} options={options} />
    </Paper>
  );
};

export default HorizontalBarChart;
