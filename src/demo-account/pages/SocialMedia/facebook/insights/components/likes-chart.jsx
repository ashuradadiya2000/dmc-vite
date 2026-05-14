import moment from 'moment';
import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash } from '../../../../../../helper';
import { interactionsData } from '../data';

const LikesChart = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (interactionsData) {
      setChartData(interactionsData);
    }
  }, [interactionsData]);

  const chartDataList = {
    series: [
      {
        name: 'Likes',
        data: chartData?.map((ele) => ele?.new_like ?? [])
      },
      {
        name: 'Link Clicks',
        data: chartData?.map((ele) => ele?.link_clicks ?? [])
      },
      {
        name: 'page Views',
        data: chartData?.map((ele) => ele?.page_views ?? [])
      },
      {
        name: 'Engagement',
        data: chartData?.map((ele) => ele?.engagement ?? [])
      }
    ],
    options: {
      chart: {
        height: 350,
        type: 'area',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      grid: {
        borderColor: '#cacaca',
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        padding: {
          top: 0,
        }
      },
      stroke: {
        curve: 'smooth',
        width: [2, 2, 2, 2],
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          rotate: 0
        },
        tickAmount: 5,
        categories: chartData?.map((ele) => moment(ele?.date).format('DD MMM YYYY')),
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        min: 0,
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
        scrollbar: {
          enabled: true
        },
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#0015a7', '#385af9', '#10aef1', '#93bde1'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 280
            },
            legend: {
              position: 'bottom',
              horizontalAlign: 'center',
            },
            xaxis: {
              tickAmount: 2,
              labels: {
                rotate: -45
              },
            },
          }
        }
      ],
    },
  };

  return (
    <>
      <div className='analytics-card card'>
        <div className='title-text'>
          <h6 className='mb-0'>PAGE Engagement</h6>
        </div>
        <div className='card-body p-3'>
          <div id="engagementchart" className='chart-list-wrapper countryList-chart'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={280} />
          </div>
        </div>
      </div>
    </>
  )
}

export default LikesChart
