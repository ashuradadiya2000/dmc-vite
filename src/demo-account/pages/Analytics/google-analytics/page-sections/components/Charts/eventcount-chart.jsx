import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import staticData from '../../../json/eventcount-chart-data.json';

const EventCountChart = () => {
  const [chartData, setChartData] = useState([]);
  const [chartDataLoading, setChartDataLoading] = useState(true);

  useEffect(() => {
    setChartData(staticData);
    setChartDataLoading(false);
  }, []);

  const chartDataList = {
    series: chartData.map((ele) => parseInt(ele.eventCount)), 
    options: {
      labels: chartData.map((ele) => ele.currentData), 
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent'],
      },
      responsive: [
        {
          breakpoint: 1200,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 320,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    },
  };

  return (
    <>
      <div className='title-section'>
        <h2>Event Count</h2>
      </div>
      <div className='card metrics-card'>
        {chartDataLoading ? (
          <div className='page-loading'>
            <Spinner animation="border" variant="secondary" className='ms-2' />
          </div>
        ) : (
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={400} />
          </div>
        )}
      </div>
    </>
  );
}

export default EventCountChart;
