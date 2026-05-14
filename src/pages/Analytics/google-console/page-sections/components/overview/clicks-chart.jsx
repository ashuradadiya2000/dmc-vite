import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { calculateSum, formatCash, getPercentage, isArrayValid } from '../../../../../../helper';
import ToolTipCustom from '../../../../../../components/tooltip';
import { TimeRangeDropdown } from '../../../common-data';

const ClicksChartCard = ({ allDataList, loading }) => {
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
        name: "Clicks",
        type: 'column',
        data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.clicks),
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
        width: ['2'],
        curve: 'smooth'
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
      colors: ['#325789'],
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

  const clickSum = calculateSum(metricsData?.currentGSCData?.map(el => el?.clicks));
  const clickPreSum = calculateSum(metricsData?.prevGSCData?.map(el => el?.clicks));
  const totalClick = getPercentage(clickSum, clickPreSum);
  return (
    <div className='section-block'>
      <div className='card metrics-card text-start p-4 pb-2'>
        <div className='row mb-3 g-3'>
          <div className='col-md-6'>
            <div className='chart-title-card'>
              <h5 className='chart-title'>Total Website Clicks <ToolTipCustom values="Total Website Clicks" icons={<><i className="ri-information-line"></i></>} /></h5>
              <h6 className='total-count'>
                {clickSum ? formatCash(clickSum) : 0}
                {clickPreSum == 0 ? <span className="rate">0%</span> : <>
                  {totalClick ? <span className={`rate ${totalClick > 0 ? 'text-green' : 'text-red'}`}><i className={totalClick > 0 ? 'bi bi-arrow-up' : 'bi bi-arrow-down'}></i> {Math.abs(totalClick)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
                </>}
              </h6>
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

export default ClicksChartCard
