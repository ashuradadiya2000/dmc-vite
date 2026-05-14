import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../../../helper';

const AvgPositionChart = ({ allDataList, loading }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (allDataList?.length > 0) {
      const filterdList = [];
      for (const item of allDataList) {
        if (item?.position > 0) {
          filterdList?.push(item)
        }
      }
      setChartData(filterdList);
    } else {
      setChartData([]);
    }
  }, [allDataList]);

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
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          chartData?.length > 0 ? <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={240} />
          </div> : <div className='page-loading'>No Data Found</div>
        }
      </div>
    </>
  )
}

export default AvgPositionChart
