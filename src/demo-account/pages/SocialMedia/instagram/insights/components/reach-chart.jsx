import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../../helper';
import { AccInsightsData } from '../data';

const ReachChart = () => {

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (AccInsightsData) {
      const obj = [
        {
          name: 'Non-Followers',
          value: AccInsightsData && AccInsightsData?.reach?.non_follower,
        },
        {
          name: 'Followers',
          value: AccInsightsData && AccInsightsData?.reach?.follower,
        },
      ]
      setChartData(obj?.filter(item => item?.value > 0));
    }
  }, [AccInsightsData]);
  const circleChart = {
    series: chartData?.map((ele) => ele?.value ?? []),
    options: {
      labels: chartData?.map((ele) => ele?.name ?? []),
      colors: ['#f7dc61', '#892ba3'],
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
      legend: {
        show: false
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      // noData: {
      //   text: loading ? "Loading..." : 'No Data Found',
      // },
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
        <h6 className='mb-0'>ACCOUNT REACH</h6>
      </div>
      <div className='card-body p-3'>
        <div className='reach-chart-list'>
          <div className="name-block">
            <h5>{AccInsightsData && formatCash(AccInsightsData?.reach?.follower)}</h5>
            <span style={{ '--color': '#892ba3' }}>Followers</span>
          </div>
          <div id="Reachchart" className='chart-list-wrapper'>
            <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={200} />
          </div>
          <div className="name-block">
            <h5>{AccInsightsData && formatCash(AccInsightsData?.reach?.non_follower)}</h5>
            <span style={{ '--color': '#f7dc61' }}>Non-Followers</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReachChart
