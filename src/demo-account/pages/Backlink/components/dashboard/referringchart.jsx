import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ExportTableData from '../../../../../components/common-table';

const ReferringChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);
  const [csvDataList, setCsvDataList] = useState([]);
  const [status, setStatus] = useState({ key: '3M', label: '3 M' });
  const [showExport, setShowExport] = useState(false);

  const monthFilter = [
    { key: '3M', label: '3 M' },
    { key: '6M', label: '6 M' },
    { key: '12M', label: '12 M' },
    { key: '24M', label: '24 M' },
  ];
  useEffect(() => {
    if (data) {
      const dataList = data?.sort((a, b) => new Date(b?.date) - new Date(a?.date))

      const sliceMap = {
        '3M': 3,
        '6M': 6,
        '12M': 12,
        '24M': 24,
      };
      const monthsToSlice = sliceMap[status?.key] || dataList?.length;
      const chartData = dataList?.slice(0, monthsToSlice);

      const platformTypes = chartData[0] && chartData[0].referring_links_platform_types
        ? Object.keys(chartData[0].referring_links_platform_types)
        : [];

      const transformedData = platformTypes?.map(type => ({
        name: type,
        data: chartData?.map(item => ({
          x: moment(item?.date)?.format('YYYY MMM'),
          y: item?.referring_links_platform_types[type] || 0,
        })),
      }));
      setChartData(transformedData);
      const convertedData = isArrayValid(dataList)?.map(item => ({
        ...item,
        platform_types: item?.referring_links_platform_types && Object.entries(item?.referring_links_platform_types)?.map(([key, value]) => ({
          Name: key,
          Value: value
        }))
      }));
      setCsvDataList(convertedData);
    }
  }, [data, status]);

  const options = {
    chart: {
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      },
    },
    grid: {
      borderColor: '#cacaca',
      strokeDashArray: 5,
      xaxis: {
        lines: {
          opacity: 1,
          show: true
        }
      },
      show: true,
      padding: { top: 0, bottom: -10 },
    },
    stroke: {
      show: true,
      width: [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      dashArray: [12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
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
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        rotate: 0
      },
      tickAmount: 10,
    },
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
    colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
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
  };

  return (
    <>

      <div className='card mb-0 referring-chart'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>Backlinks By Platform Type</h6>
          <ul className='overall-link-tab ms-auto'>
            {isArrayValid(monthFilter)?.map(item => (
              <li key={item?.key} className={status?.key === item?.key ? 'active' : ''} onClick={() => { setStatus(item); }} >
                {item?.label}
              </li>
            ))}
          </ul>

          {csvDataList?.length > 0 && <ExportTableData
            csvdata={csvDataList}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="platform_type"
          />
          }
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          chartData?.length > 0 ?
            <div className='card-body p-2'>

              <div id="backlinks-chart" className='chart-list-wrapper'>
                <ReactApexChart options={options} series={chartData} type="line" height={300} />
              </div>
            </div> : <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default ReferringChart
