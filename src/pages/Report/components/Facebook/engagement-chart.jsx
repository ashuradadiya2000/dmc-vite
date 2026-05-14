import moment from 'moment';
import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';
import { isVisible } from '../../data';

const EngagementChart = ({ data, currentItem, loading }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data?.length > 0) {
      const sortArray = data?.sort(function (a, b) {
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
    } else {
      setChartData([]);
    }
  }, [data]);

  const chartDataList = {
    series: currentItem?.tabs?.map(({ label, value }) => ({
      name: label,
      type: 'line',
      data: isArrayValid(chartData)?.map((ele) => ele?.[value] ?? 0),
      show: isVisible(currentItem?.tabs, value) ? true : false,
    })),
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
        // tickPlacement: 'between',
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
      <div className='analytics-card card mb-0'>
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

export default EngagementChart
