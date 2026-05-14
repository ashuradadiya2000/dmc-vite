import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../helper';

const ContentTypeChart = ({ data, loading, storyData, setPdfData }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data && storyData) {
      const obj = [
        {
          name: 'Reel',
          value: data && data?.reduce((acc, cur) => acc + (cur?.media_type === "VIDEO" ?? 0), 0),
        },
        {
          name: 'Carousel',
          value: data && data?.reduce((acc, cur) => acc + (cur?.media_type === "CAROUSEL_ALBUM" ?? 0), 0),
        },
        {
          name: 'Static',
          value: data && data?.reduce((acc, cur) => acc + (cur?.media_type === "IMAGE" ?? 0), 0),
        },
        {
          name: 'Story',
          value: storyData && storyData?.length,
        }
      ]
      // ?.filter(item => item?.value > 0)
      setChartData(obj?.filter(item => item?.value > 0));
      setPdfData((prevData) => ({
        ...prevData,
        contentType: [...obj],
      }));
    }
  }, [data]);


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
      // legend: {
      //   show: false
      // },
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
        <h6 className='mb-0'>content type</h6>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        chartData?.length > 0 ?
          <div className='card-body p-3'>
            <div id="Reachchart" className='chart-list-wrapper'>
              <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={210} />
            </div>
          </div> :
          <div className='page-loading'><h6>No Data Found</h6></div>
      }
    </div>
  )
}

export default ContentTypeChart
