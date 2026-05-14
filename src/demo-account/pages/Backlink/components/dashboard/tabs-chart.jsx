import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import { Spinner, Tab, Tabs } from 'react-bootstrap';
import moment from 'moment';
import ExportTableData from '../../../../../components/common-table';

const TabsChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);
  const [status, setStatus] = useState({ key: '3M', label: '3 M' });
  const [showExport, setShowExport] = useState(false);
  const [activeTab, setActiveTab] = useState('domains')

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

  const activeData = isArrayValid(chartData)?.map((ele) => ele?.new_referring_domains ?? 0);
  const lostData = isArrayValid(chartData)?.map((ele) => -Math.abs(ele?.lost_referring_domains) ?? 0);

  const domainsDataList = {
    series: [
      {
        name: 'Active',
        data: activeData,
      },
      {
        name: 'Lost',
        data: lostData,
      }
    ],
    options: {
      chart: {
        stacked: true,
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
        show: false,
        horizontalAlign: 'right',
        position: 'top',
      },
      plotOptions: {
        bar: {
          columnWidth: '14px',
          borderRadius: 6,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
        },
      },
      grid: {
        yaxis: {
          lines: {
            show: true
          }
        },
      },
      yaxis: {
        forceNiceScale: true,
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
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
        tickAmount: 4,
        categories: isArrayValid(chartData)?.map((ele) => moment(ele?.date)?.format('YYYY MMM') ?? 0),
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
      colors: ['#5BD982', '#FD6257'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            plotOptions: {
              bar: {
                columnWidth: '10px',
                borderRadius: 5,
              },
            },
            xaxis: {
              tickAmount: 2,
            },
          },
        }
      ]
    },
  };

  const activeDatabacklinks = isArrayValid(chartData)?.map((ele) => ele?.new_backlinks ?? 0);
  const lostDatabacklinks = isArrayValid(chartData)?.map((ele) => -Math.abs(ele?.lost_backlinks) ?? 0);

  const backlinksDataList = {
    series: [
      { name: 'Active', data: activeDatabacklinks },
      { name: 'Lost', data: lostDatabacklinks }
    ],
    options: {
      chart: {
        stacked: true,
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
        show: false,
        horizontalAlign: 'right',
        position: 'top',
      },
      plotOptions: {
        bar: {
          columnWidth: '14px',
          borderRadius: 6,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
        },
      },
      grid: {
        yaxis: {
          lines: {
            show: true
          }
        },
      },
      yaxis: {
        forceNiceScale: true,
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return formatCash(Math.round(value));
          }
        },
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
        tickAmount: 4,
        categories: isArrayValid(chartData)?.map((ele) => moment(ele?.date)?.format('YYYY MMM') ?? 0),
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
      colors: ['#5BD982', '#FD6257'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            plotOptions: {
              bar: {
                columnWidth: '10px',
                borderRadius: 5,
              },
            },
            xaxis: {
              tickAmount: 2,
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='card mb-0 tabs-chart'>
        <div className='card-body'>
          {chartData?.length > 0 && <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name={activeTab === 'domains' ? 'new_lost_referring_domains' : 'new_lost_backlinks'}
          />
          }
          <Tabs
            defaultActiveKey="domains"
            className='chart-tabs'
            onSelect={(key) => setActiveTab(key)}
          >
            <Tab eventKey="domains" title="New & Lost referring domains">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                chartData?.length > 0 ?
                  <>
                    <ul className='overall-link-tab'>
                      {isArrayValid(monthFilter)?.map(item => (
                        <li key={item?.key} className={status?.key === item?.key ? 'active' : ''} onClick={() => { setStatus(item); }} >
                          {item?.label}
                        </li>
                      ))}
                    </ul>
                    <div id="backlinks-chart" className='chart-list-wrapper'>
                      <ReactApexChart options={domainsDataList?.options} series={domainsDataList?.series} type='bar' height={220} />
                    </div>
                  </>
                  :
                  <div className='page-loading'><h6>No Data Found</h6></div>
              }
            </Tab>
            <Tab eventKey="backlinks" title="New & Lost Backlinks">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                chartData?.length > 0 ?
                  <>
                    <ul className='overall-link-tab'>
                      {isArrayValid(monthFilter)?.map(item => (
                        <li key={item?.key} className={status?.key === item?.key ? 'active' : ''} onClick={() => { setStatus(item); }} >
                          {item?.label}
                        </li>
                      ))}
                    </ul>
                    <div id="backlinks-chart" className='chart-list-wrapper'>
                      <ReactApexChart options={backlinksDataList?.options} series={backlinksDataList?.series} type='bar' height={220} />
                    </div>
                  </>
                  :
                  <div className='page-loading'><h6>No Data Found</h6></div>
              }
            </Tab>
          </Tabs>
        </div>
      </div>
    </>
  )
}

export default TabsChart