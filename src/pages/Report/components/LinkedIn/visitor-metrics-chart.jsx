import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';
import ReactApexChart from 'react-apexcharts';

const VisitorMetricsCharts = ({ data, loading, currentItem }) => {
  const [visitorData, setVisitorData] = useState([]);

  const findSelectedData = (data, selected) => {
    const selectedValue = selected;
    return data[selectedValue] || [];
  };

  const getSortedData = (data, metrics) => {
    return data?.sort((a, b) => {
      return metrics === 'staff_count_range_data'
        ? b.name - a.name
        : b.value - a.value;
    })?.slice(0, 10);
  };

  useEffect(() => {
    if (data) {
      const selectedData = findSelectedData(data, currentItem?.metrics_tab);
      const sortedData = getSortedData(selectedData, currentItem?.metrics_tab);
      setVisitorData(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const chartDataList = {
    series: [{
      name: 'Total',
      data: isArrayValid(visitorData)?.map(el => el?.value ?? 0),
    }],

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
      grid: {
        borderColor: '#cacaca',
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        show: true,
        padding: { top: -10, bottom: -10 },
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
          distributed: true,
          columnWidth: '18px',
          borderRadius: 8,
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
          show: false,
        },
        axisTicks: {
          show: false,
        },
        categories: isArrayValid(visitorData)?.map(el => el?.name?.split(' ')),
      },
      yaxis: {
        axisBorder: {
          show: false,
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
      colors: ['#007bb6', '#a2d5c6', '#f7dc61', '#892ba3', '#9a9fa6', '#d39d99', '#fe3a9e'],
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
                borderRadius: 7,
              },
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>visitor metrics</h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          visitorData?.length > 0 ?
            <div className='card-body p-3'>
              <div id="visitor-chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={350} type='bar' />
              </div>
            </div>
            : <div className='page-loading'><h6>No Data Found</h6></div>}
      </div>
    </>
  )
}

export default VisitorMetricsCharts
