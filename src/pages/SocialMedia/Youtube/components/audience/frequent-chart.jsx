import React from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash } from '../../../../../helper';
import { DownloadIcon } from '../../../../../components/icons';

const FrequentChart = () => {

  const chartDataList = {
    series: [{
      name: 'Total',
      data: [21, 22, 10, 28, 56, 74, 85]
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
      dataLabels: {
        enabled: false
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      plotOptions: {
        bar: {
          columnWidth: '24px',
          startingShape: "rounded",
          endingShape: "rounded",
          borderRadius: 12,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all',
          colors: {
            backgroundBarColors: ["#F8F8F8"],
            backgroundBarOpacity: 1,
            backgroundBarRadius: 20
          }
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
        padding: { top: 0, bottom: 0 },
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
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
          show: true,
          rotate: 0
        },
        categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        // categories: isArrayValid(chartData)?.map((ele) => moment(ele?.date)?.format('YYYY MMM') ?? 0),
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      colors: ['#B50304'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '200px',
            },
            plotOptions: {
              bar: {
                columnWidth: '15px',
                borderRadius: 7,
                colors: {
                  backgroundBarRadius: 7
                }
              },
            },
          },
        },
        {
          breakpoint: 575,
          options: {
            plotOptions: {
              bar: {
                columnWidth: '10px',
                borderRadius: 5,
                colors: {
                  backgroundBarRadius: 5
                }
              },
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
          <h6 className='mb-0'>most frequent timings</h6>
          <button className='audit-export-btn'>
            <DownloadIcon fillColor='#000000' />
          </button>
          {/* <ExportTableData
            // csvdata={chartData}
            // showExport={showExport}
            // setShowExport={setShowExport}
            page_name="toxic_backlinks"
          /> */}
        </div>
        <div className='card-body p-3'>
          {/* {loading ?
              <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
              data && Object.keys(data)?.length > 0 ? */}
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='bar' height={285} />
          </div>
          {/* :
              <div className='page-loading'><h6>No Data Found</h6></div>
          } */}
        </div>
      </div>
    </>
  )
}

export default FrequentChart
