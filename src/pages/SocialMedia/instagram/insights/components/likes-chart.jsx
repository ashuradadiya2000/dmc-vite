import moment from 'moment';
import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../../helper';

const LikesChart = ({ data, loading, setPdfData }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data) {
      ManageListStatus(data);
    }
  }, [data]);

  const ManageListStatus = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.views > 0 || item?.reach > 0 || item?.profile_views > 0 || item?.follower_count > 0) {
        filterdList?.push(item)
      }
    }
    const topList = list?.sort((a, b) => (b.views - a.views || b.reach - a.reach || b.profile_views - a.profile_views || b.follower_count - a.follower_count))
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
    setPdfData((prevData) => ({
      ...prevData,
      insightsChat: [...sortArray],
    }));
    // setChartData(sortArray?.slice(0, 10));
  }

  const viewsData = isArrayValid(chartData)?.map((ele) => ele?.views ?? 0);
  const reachData = isArrayValid(chartData)?.map((ele) => ele?.reach ?? 0);
  const followerData = isArrayValid(chartData)?.map((ele) => ele?.follower_count ?? 0);

  const chartDataList = {
    series: [
      // {
      //   name: 'Views',
      //   data: viewsData
      // },
      {
        name: 'Reach',
        data: reachData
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
