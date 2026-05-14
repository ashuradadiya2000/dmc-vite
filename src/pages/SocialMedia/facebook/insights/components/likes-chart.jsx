import moment from 'moment';
import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../helper';

const LikesChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data) {
      ManageListStatus(data);
    }
  }, [data]);

  const ManageListStatus = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.engagement > 0 || item?.follower > 0 || item?.impression > 0 || item?.organic_impressions > 0 || item?.page_views > 0) {
        filterdList?.push(item)
      }
    }
    const topList = list?.sort((a, b) => (b.engagement - a.engagement || b.follower - a.follower || b.impression - a.impression || b.organic_impressions - a.organic_impressions || b.page_views - a.page_views))
    const sortArray = topList?.sort(function (a, b) {
      var dateA = a?.date;
      var dateB = b?.date;
      if (dateA < dateB) {
        return -1;
      } else if (dateA == dateB) {
        return 0;
      } else {
        return 1;
      }
    });
    setChartData(sortArray);
  }

  const chartDataList = {
    series: [
      {
        name: 'Engagement',
        data: chartData?.map((ele) => ele?.engagement ?? [])
      },
      {
        name: 'Follower',
        data: chartData?.map((ele) => ele?.follower ?? [])
      },
      {
        name: 'Reach',
        data: chartData?.map((ele) => ele?.impression ?? [])
      },
      {
        name: 'Organic Impressions',
        data: chartData?.map((ele) => ele?.organic_impressions ?? [])
      },
      {
        name: 'page Views',
        data: chartData?.map((ele) => ele?.page_views ?? [])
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
        }
      },
      stroke: {
        curve: 'smooth',
        width: [2, 2, 2, 2],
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
        tickAmount: 5,
        categories: chartData?.map((ele) => moment(ele?.date).format('DD MMM YYYY')),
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
      colors: ['#0015a7', '#385af9', '#10aef1', '#93bde1'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 280
            },
            legend: {
              position: 'bottom',
              horizontalAlign: 'center',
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
      <div className='analytics-card card'>
        <div className='title-text'>
          <h6 className='mb-0'>PAGE Engagement</h6>
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            chartData?.length > 0 ? <div id="engagementchart" className='chart-list-wrapper countryList-chart'>
              <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={280} />
            </div> : <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default LikesChart
