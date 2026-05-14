import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../../../../helper';
import staticData from '../../../json/avgposition-chart-data.json'; 

const AvgPositionChart = () => {
  const [chartData, setChartData] = useState();
  const loading = false;
  useEffect(() => {
    setChartData(staticData);
  }, []);

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.position),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.dimensionType || []),
      colors: ['#1F8F3D', '#39D56A', '#4F0F61'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return value?.toFixed(2);
          }
        },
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
            legend: {
              position: 'bottom',
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='title-section'>
        <h2>Devices / Avg. Position</h2>
      </div>
      <div className='card metrics-card'>
        {loading ? (
          <div className='page-loading'>
            <Spinner animation="border" variant="secondary" className='ms-2' />
          </div>
        ) : (
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={280} />
          </div>
        )}
      </div>
    </>
  );
}

export default AvgPositionChart;
