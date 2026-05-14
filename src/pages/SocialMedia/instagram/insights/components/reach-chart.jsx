import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../helper';

const ReachChart = ({ data, loading, setPdfData }) => {

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data) {
      const obj = [
        {
          name: 'Non-Followers',
          value: data && data?.reach?.non_follower,
        },
        {
          name: 'Followers',
          value: data && data?.reach?.follower,
        },
      ]
      setChartData(obj?.filter(item => item?.value > 0));
      setPdfData((prevData) => ({
        ...prevData,
        accountReach: [...obj],
      }));
    }
  }, [data]);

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
        <h6 className='mb-0'>account reach</h6>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        chartData?.length > 0 ?
          <div className='card-body p-3'>
            <div className='reach-chart-list'>
              <div className="name-block">
                <h5>{data && formatCash(data?.reach?.follower)}</h5>
                <span style={{ '--color': '#892ba3' }}>Followers</span>
              </div>
              <div id="Reachchart" className='chart-list-wrapper'>
                <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={200} />
              </div>
              <div className="name-block">
                <h5>{data && formatCash(data?.reach?.non_follower)}</h5>
                <span style={{ '--color': '#f7dc61' }}>Non-Followers</span>
              </div>
            </div>
          </div> :
          <div className='page-loading'><h6>No Data Found</h6></div>
      }
    </div>
  )
}

export default ReachChart
