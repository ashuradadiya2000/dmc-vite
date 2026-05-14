import React from 'react'
import ReactApexChart from 'react-apexcharts';

const LocationChart = () => {
  const chartDataList = {
    series: [
      {
        name: 'series1',
        data: [31, 40, 28, 51, 42, 109]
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
        categories: ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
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
      <h6 className='dashboard-title-text'>LOCATION <button className='btn btn-primary btn-sm'>Click here for more deatils</button></h6>
      <div className='keyword-card-item h-auto'>
        <div className='keyword-body'>
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={200} />
          </div>
        </div>
      </div>
    </>
  )
}

export default LocationChart
