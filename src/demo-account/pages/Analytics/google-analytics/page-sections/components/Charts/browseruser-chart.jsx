import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../../helper';
import { Spinner } from 'react-bootstrap';
import browserData from '../../../json/browseruser-chart-data.json'; 

const BrowserUserChart = () => {
  const [loadingData, setLoadingData] = useState(false);
  const [browserList, setBrowserList] = useState([]);

  useEffect(() => {
    setLoadingData(true);
    setTimeout(() => {
      setBrowserList(browserData); 
      setLoadingData(false); 
    }, 1000); 
  }, []);

  const chartDataList = {
    series: [
      {
        name: 'Total users',
        data: isArrayValid(browserList)?.map((ele) => ele?.activeUsers ?? []),
      }
    ],
    options: {
      chart: {
        width: "100%",
        type: "bar",
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      plotOptions: {
        bar: {
          barHeight: '20px',
          horizontal: true,
          dataLabels: {
            position: 'top',
          },
        }
      },
      dataLabels: {
        enabled: false,
        offsetX: 25,
        style: {
          fontSize: '12px',
          colors: ['#ffffff'],
          fontWeight: '500'
        }
      },
      stroke: {
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        categories: isArrayValid(browserList)?.map((ele) => ele?.browserName ?? []),
      },
      legend: {
        position: "right",
        verticalAlign: "top",
        containerMargin: {
          left: 35,
          right: 60
        }
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 250
            },
            plotOptions: {
              bar: {
                borderRadius: 4,
                borderRadiusApplication: "end",
                borderRadiusWhenStacked: "last",
                columnWidth: '10px',
                horizontal: false
              }
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ],
    }
  };

  return (
    <>
      <div className='card metrics-card'>
        {loadingData ? (
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div>
        ) : (
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={400} />
          </div>
        )}
      </div>
    </>
  );
}

export default BrowserUserChart;
