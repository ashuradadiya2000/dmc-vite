

import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import useMediaQuery from '../../../../../helper/useMediaQuery';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';

const OverAllChart = ({ data, loading }) => {
  const isMobile = useMediaQuery(768);
  const [chartData, setChartData] = useState([]);
  const [status, setStatus] = useState({ key: '3M', label: '3 M' });
  const monthFilter = [
    { key: '3M', label: '3 M' },
    { key: '6M', label: '6 M' },
    { key: '12M', label: '12 M' },
    { key: '24M', label: '24 M' },
  ];
  useEffect(() => {
    if (data) {
      const dataList = data?.sort((a, b) => new Date(b?.date) - new Date(a?.date));
      const sliceMap = {
        '3M': 3,
        '6M': 6,
        '12M': 12,
        '24M': 24,
      };
      const monthsToSlice = sliceMap[status?.key] || dataList?.length;
      setChartData(dataList?.slice(0, monthsToSlice));
    }
  }, [data, status]);
  const backlinkData = isArrayValid(chartData)?.map((ele) => ele?.backlinks ?? 0);
  const refData = isArrayValid(chartData)?.map((ele) => ele?.referring_domains ?? 0);
  const trustData = isArrayValid(chartData)?.map((ele) => (ele?.rank / 10) ?? 0);

  const domainsminYValue = Math.min(...backlinkData, ...refData, ...trustData);

  const chartDataList = {
    series: [
      {
        name: 'Backlink',
        data: backlinkData,
        type: 'line',
      },
      {
        name: 'Ref Domain',
        data: refData,
        type: 'line',
      },
      {
        name: 'Domain Trust',
        data: trustData,
        type: 'line',
      },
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
        yaxis: {
          lines: {
            show: true
          }
        },
        padding: { top: 0, bottom: -10 },
      },
      stroke: {
        show: true,
        width: [1.5, 1.5, 1.5],
        dashArray: [8, 8, 8],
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
        show: false,
        horizontalAlign: 'right',
        position: 'top',
      },
      xaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          rotate: 0
        },
        tickAmount: 4,
        categories: isArrayValid(chartData)?.map((ele) => moment(ele?.date)?.format('YYYY MMM') ?? ''),
      },
      yaxis: [
        {
          seriesName: 'Backlink',
          min: domainsminYValue,
          axisTicks: {
            show: false,
          },
          axisBorder: {
            show: true,
          },
          labels: {
            style: {
              colors: '#726191',
            },
            formatter: function (value) {
              return formatCash(Math.round(value));
            }
          },
        },
        {
          seriesName: 'Ref Domain',
          min: domainsminYValue,
          opposite: true,
          axisBorder: {
            show: true,
          },
          axisTicks: {
            show: false,
          },
          show: false,
          labels: {
            style: {
              colors: '#dac6ff',
            },
            formatter: function (value) {
              return formatCash(Math.round(value));
            }
          },
        },
        {
          seriesName: 'Domain Trust',
          min: domainsminYValue,
          opposite: true,
          axisBorder: {
            show: true,
          },
          axisTicks: {
            show: false,
          },
          show: !isMobile,
          labels: {
            style: {
              colors: '#f7dc61',
            },
            // formatter: function (value) {
            //   return formatCash(value);
            // }
          },
        },
      ],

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
      colors: ['#726191', '#dac6ff', '#f7dc61'],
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
      <div className='card mb-0'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>OverAll</h6>
          <ul className='overall-link-tab'>
            {isArrayValid(monthFilter)?.map(item => (
              <li key={item?.key} className={status?.key === item?.key ? 'active' : ''} onClick={() => { setStatus(item); }} >
                {item?.label}
              </li>
            ))}
          </ul>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          chartData?.length > 0 ?
            <div className='card-body p-3'>
              <div id="backlinks-chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={250} />
              </div>
            </div> : <div className='page-loading'><h6>No Data Found</h6></div>}
      </div>
    </>
  )
}

export default OverAllChart
