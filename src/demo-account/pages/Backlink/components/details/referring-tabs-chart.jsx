import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner, Tab, Tabs } from 'react-bootstrap';
import { formatCash, isArrayValid, textCapitalize } from '../../../../../helper';

const ReferringTabsChart = ({ data, loading }) => {
  const { getName } = require('country-list');
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data?.domain_countries) {
      const dataList = data?.domain_countries && Object.entries(data?.domain_countries)?.map(([name, values]) => {
        return {
          country_name: getName(name) ?? 'other',
          name,
          values
        };
      });
      const countriesData = dataList?.sort((a, b) => b?.values - a?.values)?.slice(0, 10)

      const linkDataList = data?.domain_link_all_types && Object.entries(data?.domain_link_all_types)?.map(([name, values]) => {
        return {
          name,
          values
        };
      });
      const linkData = linkDataList?.sort((a, b) => b?.values - a?.values)
      setChartData({ countriesData, linkData });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.domain_countries]);

  const countriesList = {
    series: [
      {
        name: 'Total',
        data: isArrayValid(chartData?.countriesData)?.map((ele) => ele?.values ?? ''),
        type: 'column',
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
        padding: { top: 0, bottom: 0 },
      },
      stroke: {
        show: true,
        width: ['2', '2'],
      },
      markers: {
        size: 5,
        hover: {
          size: 6,
        },
      },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        bar: {
          columnWidth: '55px',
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
        tickAmount: 6,
        categories: isArrayValid(chartData?.countriesData)?.map((ele) => ele?.name ?? ''),
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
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
      colors: ['#DAC6FF', '#726191'],
      responsive: [
        {
          breakpoint: 991,
          options: {
            xaxis: {
              tickAmount: 2,
            },
            plotOptions: {
              bar: {
                columnWidth: '15px',
                borderRadius: 4,
                borderRadiusApplication: 'end',
                borderRadiusWhenStacked: 'all',
              },
            },
          },
        }
      ]
    },
  };

  const linkList = {
    series: [
      {
        name: 'Total',
        data: isArrayValid(chartData?.linkData)?.map((ele) => ele?.values ?? ''),
        type: 'column',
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
        padding: { top: 0, bottom: 0 },
      },
      stroke: {
        show: true,
        width: ['2', '2'],
      },
      markers: {
        size: 5,
        hover: {
          size: 6,
        },
      },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        bar: {
          columnWidth: '55px',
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
        tickAmount: 6,
        categories: isArrayValid(chartData?.linkData)?.map((ele) => textCapitalize(ele?.name) ?? ''),
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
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
      colors: ['#DAC6FF', '#726191'],
      responsive: [
        {
          breakpoint: 991,
          options: {
            xaxis: {
              tickAmount: 2,
            },
            plotOptions: {
              bar: {
                columnWidth: '15px',
                borderRadius: 4,
                borderRadiusApplication: 'end',
                borderRadiusWhenStacked: 'all',
              },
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
          <Tabs
            defaultActiveKey="country"
            className='chart-tabs'
          >
            <Tab eventKey="country" title="Domain distribution by Country">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                data?.domain_countries && Object.keys(data?.domain_countries)?.length > 0 ?
                  <div id="backlinks-chart" className='chart-list-wrapper'>
                    <ReactApexChart options={countriesList?.options} series={countriesList?.series} height={220} />
                  </div>
                  :
                  <div className='page-loading'><h6>No Data Found</h6></div>
              }
            </Tab>
            <Tab eventKey="link_types" title="Domain distribution by Link Types">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                data?.domain_link_all_types && Object.keys(data?.domain_link_all_types)?.length > 0 ?
                  <div id="backlinks-chart" className='chart-list-wrapper'>
                    <ReactApexChart options={linkList?.options} series={linkList?.series} height={220} />
                  </div>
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

export default ReferringTabsChart
