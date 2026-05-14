import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { isArrayValid } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';

const AnchorChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    if (data) {
      const linkDataList = data && Object.entries(data)?.map(([name, values]) => {
        return {
          name,
          values
        };
      });
      const linkData = linkDataList.filter(item => item?.name !== "False");
      setChartData(linkData)
    }
  }, [data]);

  const chartDataList = {
    series: [{
      name: 'Total',
      data: isArrayValid(chartData)?.map((ele) => ele?.values ?? 0),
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
        padding: { top: -25, bottom: -20, left: 0, right: 5 },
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
          barHeight: '30px',
          distributed: true,
          horizontal: true,
          borderRadius: 15,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
          colors: {
            backgroundBarColors: ["#f5f5f5"],
            backgroundBarOpacity: 1,
          }
        }
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
        },
        categories: isArrayValid(chartData)?.map((ele) => ele?.name?.replaceAll('-', ' ') ?? ''),
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      legend: {
        show: false,
        horizontalAlign: 'center',
        position: 'top',
      },
      fill: {
        opacity: 1
      },
      colors: ['#94ffb5', '#ffd685', '#9ec8f3', '#f5b1d9', '#dba2f6'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 150,
            },
            plotOptions: {
              bar: {
                barHeight: '15px',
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
      <div className='card mb-3 anchor-cahrt'>
        <div className='title-text'>
          <h6 className='mb-0'>BACKLINK TYPES</h6>
        </div>
        <div className='card-body pb-1 pb-md-3 p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            chartData?.length > 0 ?
              <div id="backlink-chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={280} type='bar' />
              </div>
              : <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default AnchorChart
