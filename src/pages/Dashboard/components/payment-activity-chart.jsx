import React, { useEffect, useState } from 'react'
import { DollerIcons } from '../../../components/icons/icons'
import { formatCash, isArrayValid } from '../../../helper';
import HistoryDateRangePicker from '../datepicker';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';

const PaymentActivityChart = () => {
  const [timeStatus, setTimeStatus] = useState('12_month');
  const [chartsData, setChartsData] = useState([]);
  const [dateList, setDateList] = useState([new Date(), new Date()]);
  const chartList = [
    {
      "dimensionType": "2025-05-01",
      "income": 2144,
      "expense": 3346,
    },
    {
      "dimensionType": "2025-05-02",
      "income": 2527,
      "expense": 2569,
    },
    {
      "dimensionType": "2025-05-03",
      "income": 1758,
      "expense": 2641,
    },
    {
      "dimensionType": "2025-05-04",
      "income": 2246,
      "expense": 3245,
    },
    {
      "dimensionType": "2025-05-05",
      "income": 2745,
      "expense": 4928,
    },
    {
      "dimensionType": "2025-05-06",
      "income": 3645,
      "expense": 3204,
    },
    {
      "dimensionType": "2025-05-07",
      "income": 4558,
      "expense": 3624,
    }
  ]
  useEffect(() => {
    if (chartList) {
      setChartsData(chartList);
    } else {
      setChartsData(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, []);

  const timesItems = [
    { key: '12_month', label: '12 month' },
    { key: '30_days', label: '30 days' },
    { key: '7_days', label: '7 days' },
    { key: '24_hours', label: '24 hours' }
  ];

  const chartDataList = {
    series: [
      {
        name: "Income",
        type: 'line',
        data: isArrayValid(chartList)?.map((ele) => ele?.income),
      },
      {
        name: "Expense",
        type: 'line',
        data: isArrayValid(chartList)?.map((ele) => ele?.expense),
      },
      // {
      //   name: "Expense",
      //   type: 'bar',
      //   data: isArrayValid(chartList)?.map((ele) => ele?.expense),
      // }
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
        borderColor: '#F1F4F9',
      },
      stroke: {
        show: true,
        width: ['3', '3'],
        curve: 'straight'
      },
      fill: {
        opacity: 1,
      },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        bar: {
          columnWidth: '24px',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
          colors: {
            backgroundBarColors: ["#F1F4F9"],
            backgroundBarOpacity: 1,
          }
        },
      },
      legend: {
        show: false,
        horizontalAlign: 'right',
        position: 'top',
      },
      xaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },

        categories: isArrayValid(chartList)?.map((ele) => moment(ele?.dimensionType).format('DD MMM YYYY')),
      },
      yaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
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
      colors: ['#1AD598', '#D65A5A'],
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
      <div className='card payment-activity'>
        <div className="card-body">
          <div className="card-title-block">
            <div className="title-block">
              <h4>Payment Activity</h4>
              <h3><DollerIcons />$ 159,461.50</h3>
            </div>
            <div className="card-time-block">
              <ul className='link-tab-list'>
                {isArrayValid(timesItems)?.map(item => (
                  <li key={item?.key} className={timeStatus === item?.key ? 'active' : ''} onClick={() => setTimeStatus(item?.key)} >
                    {item?.label}
                  </li>
                ))}
              </ul>
              <HistoryDateRangePicker
                callback={(start, end, custom) => {
                  setDateList([start, end])
                }}
              />
            </div>
          </div>
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={300} />
          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentActivityChart
