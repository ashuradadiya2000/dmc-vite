import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import moment from 'moment';import { Spinner } from 'react-bootstrap';
;

const ToxicityChart = ({ data, setToxicSumData, loading }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    if (data) {
      const linkDataList = data && Object.entries(data)?.map(([date, values]) => {
        return {
          date,
          ...values
        };
      });
      const sortedData = linkDataList?.sort((a, b) => new Date(b?.date) - new Date(a?.date));
      setChartData(sortedData)
      const sumDataList = {
        high: sortedData?.reduce((acc, cur) => acc + (cur?.high ?? 0), 0),
        medium: sortedData?.reduce((acc, cur) => acc + (cur?.medium ?? 0), 0),
        low: sortedData?.reduce((acc, cur) => acc + (cur?.low ?? 0), 0),
        non_toxic: sortedData?.reduce((acc, cur) => acc + (cur?.non_toxic ?? 0), 0),
      }
      setToxicSumData(sumDataList);
    }
  }, [data]);

  const chartDataList = {
    series: [
      {
        name: 'High',
        data: isArrayValid(chartData)?.map((ele) => ele?.high ?? 0),
        type: 'line',
      },
      {
        name: 'Medium',
        data: isArrayValid(chartData)?.map((ele) => ele?.medium ?? 0),
        type: 'line',
      },
      {
        name: 'Low',
        data: isArrayValid(chartData)?.map((ele) => ele?.low ?? 0),
        type: 'line',
      },
      {
        name: 'Non-Toxic',
        data: isArrayValid(chartData)?.map((ele) => ele?.non_toxic ?? 0),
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
        padding: { top: 0, bottom: -10 },
      },
      stroke: {
        show: true,
        width: ['2', '2', '2', '2'],
        dashArray: [10, 10, 10, 10],
        curve: 'smooth'
      },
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
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      xaxis: {
        axisTicks: {
          show: false,
        },
        tickAmount: 10,
        categories: isArrayValid(chartData)?.map((ele) => moment(ele?.date)?.format("MMM YYYY") ?? 0),
      },
      yaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: true,
        },
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
        scrollbar: {
          enabled: true
        },
      },
      colors: ['#FF2323', '#FF6F00', '#FAD148', '#5BD982'],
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
      responsive: [
        {
          breakpoint: 1200,
          options: {
            xaxis: {
              tickAmount: 5,
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            xaxis: {
              tickAmount: 3,
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='card mb-3 tabs-chart'>
        <div className='title-text'>
          <h6 className='mb-0'>Toxicity</h6>
        </div>
        <div className='card-body'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            data && Object.keys(data)?.length > 0 ?
              <div id="backlinks-chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={300} />
              </div>
              :
              <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default ToxicityChart
