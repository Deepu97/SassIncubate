import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

const RadialChartJS = ({ value,name,color }) => {
    console.log('Rendering RadialChartJS with value:', value);
  const data = {
    datasets: [{
      data:value? [value, 100 - value]: [0, 100],
      backgroundColor: [color, '#f5f5f5'],
      borderWidth: 0,
      circumference: 270,

      
      rotation: 225,
      cutout: '80%'
    }]
  };

  const options = {
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false }
    }
  };

  return (
    <div style={{ position: 'relative', width: 200, height: 200 }}>
      <Doughnut data={data} options={options} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          {value}%
        </div>
    

            <div style={{ fontSize: '1rem', color: '#666' }}>
            {name}
            </div>
             

      </div>
    </div>
  );
};

export default RadialChartJS;