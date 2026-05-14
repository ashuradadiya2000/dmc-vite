import React  from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash } from '../../../../../helper';

const ComparisionChart = ({}) => {

  const chartDataList = {
    series: [
      {
        name: 'Value 1',
        data: [70, 27, 35, 40, 25, 15, 50],
        type: 'line',
      },
      {
        name: 'Value 2',
        data: [10, 15, 5, 10, 5, 8, 100],
        type: 'line',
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
        show: true,
        padding: {top: 0, bottom: -10, right: 0 },
      },
      stroke: {
        show: true,
        width: ['2','2'],
        curve: 'smooth'
      },
      // markers: {
      //   size: 5,
      //   hover: {
      //     size: 6,
      //   },
      // },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        bar: {
          columnWidth: '48px',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
        },
      },
      legend: {
        // show: false,
        horizontalAlign: 'right',
        position: 'top',
      },
      xaxis: {
        labels: {
          show: false,
        },
        tickAmount: 6,
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      colors: ['#2D023D','#5BD982'],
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
      <div id="backlinks-chart" className='chart-list-wrapper'>
        <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={100}/>
      </div>
    </>
  )
}

export default ComparisionChart
