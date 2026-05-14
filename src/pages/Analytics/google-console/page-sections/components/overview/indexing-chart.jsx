import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../helper';
import ToolTipCustom from '../../../../../../components/tooltip';
import { TimeRangeDropdown } from '../../../common-data';

const IndexingChartCard = ({ allDataList, loading }) => {
  const [metricsData, setMetricsData] = useState(null);
  const [selectTimeRange, setSelectTimeRange] = useState({ label: "Weekly", value: "weekly" });

  useEffect(() => {
    if (allDataList) {
      setMetricsData(allDataList);
    } else {
      setMetricsData(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [allDataList]);

  const chartDataList = {
    series: [
      {
        name: "Indexed",
        type: 'line',
        data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.clicks),
      },
      {
        name: "Not Indexed",
        type: 'line',
        data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.position),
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
        borderColor: '#cacaca',
        strokeDashArray: 4,
      },
      stroke: {
        show: true,
        width: ['2', '2'],
        // curve: 'straight'
      },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        bar: {
          columnWidth: '16px',
          borderRadius: 6,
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
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },

        categories: isArrayValid(metricsData?.currentGSCData)?.map((ele) => moment(ele?.dimensionType).format('DD MMM YYYY')),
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
      colors: ['#597BE9', '#2D023D'],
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
    <div className='section-block'>
      <div className='card metrics-card text-start p-4 pb-2'>
        <div className='row mb-3 g-3'>
          <div className='col-md-6'>
            <div className='chart-title-card'>
              <h5 className='chart-title'>Indexing Status <ToolTipCustom values="Indexing Status" icons={<><i className="ri-information-line"></i></>} /></h5>
              <div className='chart-legend indexing-legend'>
                <div className='apexcharts-legend-series'>
                  <div className='apexcharts-legend-marker' style={{ '--color': '#2D023D' }}></div>
                  <div className='apexcharts-legend-text'>50 Pages not Indexed</div>
                </div>
                <div className='apexcharts-legend-series'>
                  <div className='apexcharts-legend-marker' style={{ '--color': '#597BE9' }}></div>
                  <div className='apexcharts-legend-text'>0 Pages Indexed</div>
                </div>
              </div>
            </div>
          </div>
          <div className='col-md-6'>
            <TimeRangeDropdown
              value={selectTimeRange}
              onChange={(el) => setSelectTimeRange(el)}
              className="country-dropdown-menu"
            />
          </div>
        </div>
        {loading ?
          <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} height={300} />
          </div>
        }
      </div>
    </div>
  )
}

export default IndexingChartCard
