import React from 'react'
import ReactApexChart from 'react-apexcharts';

const AnalysisChart = () => {
  const chartDataList = {
    series: [
      {
        name: 'series1',
        data: [31, 40, 28]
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
      plotOptions: {
        bar: {
          columnWidth: '12px',
          horizontal: false,
          borderRadius: 5,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last"
        },
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: false
      },
      grid: {
        padding: {
          top: -10,
          bottom: -10,
        }
      },
      stroke: {
        width: [1],
      },
      xaxis: {
        categories: ['Mumbai', 'Pune', 'Delhi'],
      },
      colors: ['#1F8F3D'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 250
            },
            plotOptions: {
              bar: {
                borderRadius: 3,
                columnWidth: '10px',
              },
            },
          },
        }
      ]
    },
  };
  return (
    <>
      <div className='keyword-card-item'>
        <div className='keyword-body'>
          <h6 className='dashboard-title-text'>Keyword Gap Analysis <button className='btn btn-primary btn-sm'>See More</button></h6>
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={200} />
          </div>
        </div>
      </div>
    </>
  )
}

export default AnalysisChart
