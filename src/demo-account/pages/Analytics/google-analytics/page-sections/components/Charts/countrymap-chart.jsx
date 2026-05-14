import React, { useEffect, useState } from 'react';
import Chart from 'react-google-charts';
import staticData from '../../../json/countrymap-chart-data.json'; // Adjust the path based on your folder structure

const CounterMapChart = () => {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    const formattedData = [["Country", "Active Users"], ...staticData?.map(el => [el.country, el.activeUsers])];
    setSeries(formattedData);
  }, []);

  return (
    <>
      <div className='card metrics-card country-loading'>
        <Chart
          chartType="GeoChart"
          width="100%"
          data={series}
        />
      </div>
    </>
  );
}

export default CounterMapChart;
