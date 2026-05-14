import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash } from '../../../../../../helper';
import { interactionsData } from '../data';

const ImpressionChart = () => {

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (interactionsData) {
      const obj = [
        {
          name: 'Organic',
          value: interactionsData && interactionsData?.reduce((acc, cur) => acc + (cur?.organic_impressions ?? 0), 0),
        },
        {
          name: 'Paid',
          value: interactionsData && interactionsData?.reduce((acc, cur) => acc + (cur?.paid_impressions ?? 0), 0),
        }
      ]
      setChartData(obj?.filter(item => item?.value > 0));
    }
  }, [interactionsData]);

  const circleChart = {
    series: chartData?.map((ele) => ele?.value ?? []),
    options: {
      labels: chartData?.map((ele) => ele?.name ?? []),
      colors: ['#003f5c', '#ffa600'],
      stroke: {
        width: 2,
        colors: ['#ffffff']
      },
      grid: {
        padding: {
          top: 0,
          bottom: -10,
        }
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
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
              height: 200
            },
            legend: {
              position: 'bottom',
            },
          },
        }
      ]
    },
  };
  return (
    <div className='analytics-card card mb-0'>
      <div className='title-text'>
        <h6 className='mb-0'>IMPRESSIONS</h6>
      </div>
      <div className='card-body p-3'>
        <div id="impressionchart" className='chart-list-wrapper'>
          <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={248} />
        </div>
      </div>
    </div>
  )
}

export default ImpressionChart
