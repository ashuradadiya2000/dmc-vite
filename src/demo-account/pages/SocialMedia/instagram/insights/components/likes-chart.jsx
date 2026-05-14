import moment from 'moment';
import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../helper';
import { insightsData} from '../data';

const LikesChart = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (insightsData) {
      ManageListStatus(insightsData?.daily);
    }
  }, [insightsData]);

  const ManageListStatus = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.impressions > 0 || item?.reach > 0 || item?.profile_views > 0 || item?.follower_count > 0) {
        filterdList?.push(item)
      }
    }
    const topList = list?.sort((a, b) => (b.impressions - a.impressions || b.reach - a.reach || b.profile_views - a.profile_views || b.follower_count - a.follower_count))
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

  const impressionsData = isArrayValid(chartData)?.map((ele) => ele?.impressions ?? 0);
  const reachData = isArrayValid(chartData)?.map((ele) => ele?.reach ?? 0);
  const viewsData = isArrayValid(chartData)?.map((ele) => ele?.profile_views ?? 0);
  const followerData = isArrayValid(chartData)?.map((ele) => ele?.follower_count ?? 0);

  const chartDataList = {
    series: [
      {
        name: 'Impressions',
        data: impressionsData
      },
      {
        name: 'Reach',
        data: reachData
      },
      {
        name: 'Profile views',
        data: viewsData
      },
      {
        name: 'Followers',
        data: followerData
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
        forceNiceScale: true,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return value;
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
      colors: ['#a308ae', '#e63cca', '#f9a98a', '#f7dc61'],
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
          <h6 className='mb-0'>Insights</h6>
        </div>
        <div className='card-body p-3'>
          <div id="engagementchart" className='chart-list-wrapper countryList-chart'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={280} />
          </div>
        </div>
      </div>
    </>
  )
}

export default LikesChart
