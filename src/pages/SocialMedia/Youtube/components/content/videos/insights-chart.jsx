import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../helper';
import moment from 'moment';
import ExportTableData from '../../../../../../components/common-table';
import { Spinner } from 'react-bootstrap';

const InsightsChart = ({ data, loadingInsights }) => {
  const [chartData, setChartData] = useState([]);
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (data) {
      setChartData(data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const chartDataList = {
    series: [
      {
        name: 'Shares',
        data: isArrayValid(chartData)?.map((ele) => ele?.shares ?? 0)
      },
      {
        name: 'Likes',
        data: isArrayValid(chartData)?.map((ele) => ele?.likes ?? 0)
      },
      {
        name: 'Subscriber',
        data: isArrayValid(chartData)?.map((ele) => ele?.subscriber_gained ?? 0)
      },
      {
        name: 'Views',
        data: isArrayValid(chartData)?.map((ele) => ele?.views ?? 0)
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
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      stroke: {
        show: true,
        width: [1.5, 1.5, 1.5, 1.5],
        curve: 'smooth'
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
        padding: { top: 0, bottom: -10 },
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
          rotate: 0,
          show: true,
        },
        tickAmount: 4,
        categories: isArrayValid(chartData)?.map((ele) => moment(ele?.day)?.format('DD MMM YYYY') ?? 0),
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
      colors: ['#797a7c', '#FD0100', '#B50304', '#000000'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '200px',
            },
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
      <div className='card'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>insights</h6>
          {chartData?.length > 0 && <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="insights_youtube"
          />}
        </div>
        <div className='card-body p-3'>
          {loadingInsights ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
            chartData?.length > 0 ?
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='line' height={300} />
              </div>
              :
              <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default InsightsChart
