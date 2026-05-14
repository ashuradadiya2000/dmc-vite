import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatPercentage, isArrayValid, textCapitalize } from '../../../../helper';
import { Spinner } from 'react-bootstrap';

const DirectivesChart = ({ data, loading }) => {
  const [directivesData, setDirectivesData] = useState([]);
  useEffect(() => {
    if (data) {
      const formattedData = Object.entries(data)?.map(([key, value]) => ({
        keyname: key?.replace('PR', '')?.split('dir').join('dir '),
        count: value
      }));
      setDirectivesData(formattedData)
    }
  }, [data])

  const chartDataList = {
    series: [{
      name: 'Total',
      data: isArrayValid(directivesData)?.map(el => el?.count ?? 0),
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
        padding: { top: 0, bottom: -10, left: 0, right: 0 },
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
          barHeight: '13px',
          distributed: true,
          horizontal: true,
          colors: {
            backgroundBarColors: ["#eee"],
            backgroundBarOpacity: 1,
            backgroundBarRadius: 0
          }
        }
      },

      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: 0,
        colors: ['#ffffff']
      },
      xaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        categories: isArrayValid(directivesData)?.map(el => textCapitalize(el?.keyname)),
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatPercentage(value) + '%';
          }
        },
      },
      legend: {
        show: false,
      },
      fill: {
        opacity: 1
      },
      colors: ['#ffb900', '#ff6976', '#36b37e', '#ee561f', '#1492e6'],
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              height: 171,
            },
          }
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 150,
            }
          }
        }
      ],
    }
  };
  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div id="directives-chart" className='chart-list-wrapper'>
          <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={200} type='bar' />
        </div>
      }
    </>
  )
}

export default DirectivesChart
