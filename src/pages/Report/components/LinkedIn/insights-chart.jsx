import moment from 'moment';
import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';

const InsightsChart = ({ data, loading, postData }) => {
  const [chartData, setChartData] = useState('');

  useEffect(() => {
    if (data?.current || postData) {
      const organic = isArrayValid(data?.current?.organic)?.map(item => ({
        date: new Date(item?.timestamp),
        ...item
      }));
      const paid = isArrayValid(data?.current?.paid)?.map(item => ({
        date: new Date(item?.timestamp),
        ...item
      }));

      const postDataList = postData && Object.entries(postData)?.map(([timestamp, values]) => {
        return {
          timestamp,
          ...values
        };
      });
      const insightsList = isArrayValid(postDataList)?.map(item => ({
        date: new Date(parseInt(item?.timestamp)),
        ...item
      }));
      setChartData({ organic, paid, insightsList })
    }
  }, [data, postData]);

  const chartDataList = {
    series: [
      {
        name: 'Organic',
        data: isArrayValid(chartData?.organic)?.map((ele) => ele?.count ?? [])
      },
      {
        name: 'Paid',
        data: isArrayValid(chartData?.paid)?.map((ele) => ele?.count ?? [])
      },
      {
        name: 'Click',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.clickCount ?? [])
      },
      {
        name: 'Comment',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.commentCount ?? [])
      },
      {
        name: 'Engagement',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.engagement?.toFixed(2) ?? [])
      },
      {
        name: 'Visitors',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.impressionCount ?? [])
      },
      {
        name: 'Like',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.likeCount ?? [])
      },
      {
        name: 'Share',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.shareCount ?? [])
      },
      {
        name: 'Unique Visitors',
        data: isArrayValid(chartData?.insightsList)?.map((ele) => ele?.uniqueImpressionsCount ?? [])
      },
    ],
    options: {
      chart: {
        height: 350,
        type: 'area',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      grid: {
        borderColor: '#cacaca',
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        padding: {
          top: 0,
        },
      },

      stroke: {
        curve: 'smooth',
        width: [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          rotate: 0
        },
        tickPlacement: 'between',
        tickAmount: 5,
        categories: isArrayValid(chartData?.insightsList)?.map((ele) => moment(ele?.date).format("D MMM YYYY") ?? []),
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        min: 0,
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
        scrollbar: {
          enabled: true
        },
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#007BB6', '#A2C2D1', '#00ACFF', '#a2d5c6', '#f7dc61', '#892ba3', '#9a9fa6', '#d39d99', '#fe3a9e'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 280
            },
            xaxis: {
              tickAmount: 2,
              labels: {
                rotate: -45
              },
            },
          }
        }
      ],
    },
  };

  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>Insights</h6>
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            chartData ? <div id="engagementchart" className='chart-list-wrapper countryList-chart'>
              <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={280} />
            </div> : <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default InsightsChart
