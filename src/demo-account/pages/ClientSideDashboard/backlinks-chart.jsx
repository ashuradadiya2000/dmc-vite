import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../helper';
import { BacklinksIcons, PlaneGreenIcons, PlaneRedIcons, ReferringIcons } from '../../../components/icons/icons';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import CustomTooltip from '../Backlink/components/custom-tooltip';
import staticData from '../ClientSideDashboard/json/backlinks-chart-data.json'; // Import your static JSON data
import ToolTipCustom from '../../components/tooltip';

const BacklinksChart = () => {
  const [loading, setLoading] = useState(false);
  const [dashboardList, setDashboardList] = useState(); // Use static data
  const [compareItem, setCompareItem] = useState('');
  useEffect(() => {
    setDashboardList(staticData);
  }, []);

  const activeData = isArrayValid(dashboardList?.time_series_data)?.map((ele) => ele?.new_referring_domains ?? 0);
  const lostData = isArrayValid(dashboardList?.time_series_data)?.map((ele) => -Math.abs(ele?.lost_referring_domains) ?? 0);

  const chartDataList = {
    series: [
      {
        name: 'Active',
        data: activeData,
      },
      {
        name: 'Lost',
        data: lostData,
      },
    ],
    options: {
      chart: {
        stacked: true,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      stroke: {
        show: true,
        width: [1.5, 1.5],
        curve: 'smooth',
      },
      dataLabels: {
        enabled: false,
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
        borderColor: '#cacaca',
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true,
          },
        },
        show: true,
        padding: { top: 0, bottom: -10 },
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return formatCash(value);
          },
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
          show: false,
          rotate: 0,
        },
        tickAmount: 4,
        categories: isArrayValid(dashboardList?.time_series_data)?.map((ele) => moment(ele?.date)?.format('YYYY MMM') ?? 0),
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          },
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
        },
      ],
    },
  };

  const CardItem = ({ title, icon, value, className = '', upDownCount }) => {
    const difference = value - upDownCount;
    const progressValue = upDownCount > 0 ? (difference / upDownCount) * 100 : 0; // Avoid division by zero
    const progressCount = Math.abs(progressValue); // Ensure progressCount is always positive

    const upDownData = (
      <sup className={difference >= 0 ? 'text-green' : 'text-red'}>
        {difference >= 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />}
        {title === 'Domain Trust' ? difference.toFixed(2) : difference}
      </sup>
    );

    return (
      <div className='card-items'>
        <div className='card-title'>
          <h5 onClick={(e) => e.stopPropagation()}>{title}</h5>
          <div className='card-icons'>{icon}</div>
        </div>
        <div className={`card-content ${className}`}>
          <div className='left-content'>
            <h3>{formatCash(value)}</h3>
          </div>
          {upDownCount ? (
            <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
              <span>{progressCount.toFixed(2)}%</span>
              <div className="progress">
                <div className="progress-bar custom-tooltip" role="progressbar"
                  style={{ width: `${progressCount}%` }}
                  aria-valuenow={progressCount}
                  aria-valuemin="0"
                  aria-valuemax="100">
                </div>
              </div>
            </div>
          ) : ''}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className='card mb-0 backlinks-client-chart'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>backlinks</h6>
          <ToolTipCustom values="For detailed backlink data, use the Backlink Checker tab." icons={<i className="ri-information-fill"></i>} />
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            dashboardList?.time_series_data?.length > 0 ?
              <div className='row align-items-center g-3'>
                <div className='col-xl-8 col-xxl-9'>
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='line' height={300} />
                  </div>
                </div>
                <div className='col-xl-4 col-xxl-3 backlinks-card-items'>
                  <div className='backlinks-cards'>
                    <CardItem
                      title="Backlinks"
                      icon={<BacklinksIcons />}
                      value={dashboardList?.backlink_count ?? 0}
                      upDownCount={compareItem?.referring_pages}
                      tabname='backlinks'
                      tooltip={
                        <CustomTooltip
                          homeCount={formatCash(dashboardList?.home_page_link_count) ?? 0}
                          homeDec="Links to Home page"
                          pagesCount={formatCash(dashboardList?.inner_page_link_count) ?? 0}
                          pagesDec="Links to other pages"
                        />
                      }
                    />
                    <CardItem
                      title="Referring Domain"
                      icon={<ReferringIcons />}
                      value={dashboardList?.referring_domain_count ?? 0}
                      upDownCount={compareItem?.referring_domains}
                      tabname='referring'
                    />
                  </div>
                </div>
              </div>
              :
              <div className='page-loading'><h6>No results found</h6></div>
          }
        </div>
      </div>
    </>
  );
};

export default BacklinksChart;
