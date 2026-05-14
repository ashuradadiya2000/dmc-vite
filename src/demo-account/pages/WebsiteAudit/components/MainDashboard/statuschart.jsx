import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { isArrayValid } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';

const StatusChart = ({ data, loading }) => {
  const [statusData, setStatusData] = useState([]);
  useEffect(() => {
    if (data) {
      const formattedData = Object.entries(data)?.map(([key, value]) => ({
        statuskey: key === 'two_xx' && '2xx' || key === 'three_xx' && '3xx' || key === 'for_xx' && '4xx' || key === 'five_xx' && '5xx',
        keyname: key,
        ...value
      }));
      setStatusData(formattedData)
    }
  }, [data])
  
  const chartDataList = {
    series: [{
      name:'Total',
      data: isArrayValid(statusData)?.map(el => el?.count ?? 0),
    }],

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
        show: true,
        padding: { top: -25, bottom: -10, left: 0, right: 0 },
        xaxis: {
          lines: {
            show: false
          }
        },
        yaxis: {
          lines: {
            show: false
          }
        },
      },
      plotOptions: {
        bar: {
          barHeight: '12px',
          distributed: true,
          horizontal: true,
          startingShape: "rounded",
          endingShape: "rounded",
          colors: {
            backgroundBarColors: ["#eee"],
            backgroundBarOpacity: 1,
            backgroundBarRadius: 5
          }
        }
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
        },
        categories: isArrayValid(statusData)?.map(el => el?.statuskey ?? el?.keyname),
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
      },
      legend: {
        show: true,
        horizontalAlign: 'center',
        position: 'top',
      },
      fill: {
        opacity: 1
      },
      colors: ['#5bd982', '#fad148', '#fd6257', '#ff76a1'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            plotOptions: {
              bar: {
                borderRadius: 7,
              }
            },
          }
        }
      ],
    }
  };
  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div id="status-chart" className='chart-list-wrapper'>
          <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={130} type='bar' />
        </div>
      }
    </>
  )
}

export default StatusChart
