import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../../helper';
import { postData } from '../data';

const ContentTypeChart = () => {
  const [chartData, setChartData] = useState([]);

  const sortedData = postData?.data && postData?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
  useEffect(() => {
    if (sortedData) {
      const obj = [
        {
          name: 'Reel',
          value: sortedData && sortedData?.reduce((acc, cur) => acc + (cur?.media_type === "VIDEO" ?? 0), 0),
        },
        {
          name: 'Carousel',
          value: sortedData && sortedData?.reduce((acc, cur) => acc + (cur?.media_type === "CAROUSEL_ALBUM" ?? 0), 0),
        },
        {
          name: 'Static',
          value: sortedData && sortedData?.reduce((acc, cur) => acc + (cur?.media_type === "IMAGE" ?? 0), 0),
        },
        // {
        //   name: 'Story',
        //   value:storyData && storyData?.length,
        // }
      ]
      setChartData(obj?.filter(item => item?.value > 0));
    }
  }, [sortedData]);


  const circleChart = {
    series: chartData?.map((ele) => ele?.value ?? []),
    options: {
      labels: chartData?.map((ele) => ele?.name ?? []),
      colors: ['#a308ae', '#e63cca', '#f9a98a', '#f7dc61'],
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
        <h6 className='mb-0'>CONTENT TYPE</h6>
      </div>
      <div className='card-body p-3'>
        <div id="Reachchart" className='chart-list-wrapper'>
          <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={210} />
        </div>
      </div>
    </div>
  )
}

export default ContentTypeChart
