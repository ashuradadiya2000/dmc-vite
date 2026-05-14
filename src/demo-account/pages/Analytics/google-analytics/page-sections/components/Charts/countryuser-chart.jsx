import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash } from '../../../../../../../helper';
import { Spinner } from 'react-bootstrap';

import countriesData from '../../../json/countryuser-chart-data.json'; 

const CounterUserChart = () => {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    setSeries(countriesData?.slice(0, 10)?.sort((a, b) => b.activeUsers - a.activeUsers));
  }, []);

  const chartDataList = {
    series: [
      {
        name: 'Total users',
        data: series.map((ele) => ele?.activeUsers ?? []),
      },
    ],
    options: {
      chart: {
        width: '100%',
        type: 'bar',
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          barHeight: '20px',
          horizontal: true,
          dataLabels: {
            position: 'top',
          },
        },
      },
      dataLabels: {
        enabled: false,
        offsetX: 25,
        style: {
          fontSize: '12px',
          colors: ['#222'],
          fontWeight: '500',
        },
      },
      stroke: {
        width: 1,
        colors: ['#fff'],
      },
      xaxis: {
        categories: series.map((ele) => ele?.country),
      },
      legend: {
        position: 'right',
        verticalAlign: 'top',
        containerMargin: {
          left: 35,
          right: 60,
        },
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          },
        },
      },
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 250,
            },
            plotOptions: {
              bar: {
                borderRadius: 4,
                borderRadiusApplication: 'end',
                borderRadiusWhenStacked: 'last',
                columnWidth: '10px',
                horizontal: false,
              },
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
      <div className='card metrics-card country-loading'>
        {series.length === 0 ? (
          <div className='page-loading'>
            <Spinner animation='border' variant='secondary' className='ms-2' />
          </div>
        ) : (
          <div id='chart' className='chart-list-wrapper country-chart'>
            <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='bar' height={500} />
          </div>
        )}
      </div>
    </>
  );
};

export default CounterUserChart;
