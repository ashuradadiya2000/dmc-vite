import moment from 'moment';
import React from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';

const WeekChart = ({ data, loading, selectChartStatus }) => {

  const chartDataList = {
    series: [
      {
        name: 'Follower',
        data: data?.map((ele) => ele?.follower ?? [])
      },
      {
        name: 'UnFollower',
        data: data?.map((ele) => ele?.unfollower * -1 ?? [])
      }
    ],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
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
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: [2, 2],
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
        tickAmount: 6,
        categories: data?.map((ele) => moment(ele?.date).format('DD MMM YYYY')),
      },
      colors: ['#0d23ac', '#dc3545'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            xaxis: {
              tickAmount: 2,
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>FOLLOWS | UNFOLLOWS  {selectChartStatus?.selectCustomDate == true ? 'Custom' : selectChartStatus?.periodName}</h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          data?.length > 0 ?
            <div className='card-body p-3'>
              <div id="weekchart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='line' height={235} />
              </div>
            </div>
            :
            <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default WeekChart
