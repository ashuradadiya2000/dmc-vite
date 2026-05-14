import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { calculateSum, formatCash, isArrayValid, ReactSelectDropdownIndicator } from '../../../../../../helper';
import SearchSelect from '../../../../../../components/select';
import { deviceData } from '../../../common-data';

const MetricsChartCard = ({ allDataList, loading }) => {
  const [metricsData, setMetricsData] = useState(null);
  const [selectDevice, setSelectDevice] = useState('');
  const [selectCountry, setSelectCountry] = useState('');
  const [selectDeviceCategory, setSelectDeviceCategory] = useState('');
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    if (allDataList) {
      setMetricsData(allDataList);
    } else {
      setMetricsData(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [allDataList]);

  const chartseries = [
    {
      name: "impressions",
      type: 'line',
      data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.impressions ?? 0),
    },
    {
      name: "Url Clicks",
      type: 'line',
      data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.clicks ?? 0),
      hidden: activeTab === 'clicks' ? true : false,
    },
    {
      name: "URL CTR",
      type: 'line',
      data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.ctr ?? 0),
    },
    {
      name: "Avg. Position",
      type: 'line',
      data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele?.position ?? 0),
    }
  ]

  const activeSeries = [
    {
      name: activeTab?.label,
      type: 'line',
      data: isArrayValid(metricsData?.currentGSCData)?.map((ele) => ele[activeTab?.key] ?? 0),
    }
  ]

  const colorMapping = {
    impressions: "#FFCC25",
    clicks: "#3022AC",
    ctr: "#1e8e3e",
    position: "#d93025",
  };

  const chartDataList = {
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
        width: ['2', '2', '2', '2'],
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
          formatter: function (value, key) {
            if (activeTab?.key === 'ctr' || activeTab?.key === 'position' || key?.seriesIndex === 2 || key?.seriesIndex === 3) {
              return value?.toFixed(1);
            } else {
              return formatCash(value)
            }
          }
        },
        scrollbar: {
          enabled: true
        },
      },
      colors: activeTab ? [colorMapping[activeTab?.key]] : ['#FFCC25', '#3022AC', '#1e8e3e', '#d93025'],
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value, key) {
            if (activeTab?.key === 'ctr' || activeTab?.key === 'position' || key?.seriesIndex === 2 || key?.seriesIndex === 3) {
              return value?.toFixed(1);
            } else {
              return formatCash(value)
            }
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
        },
        {
          breakpoint: 575,
          options: {
            xaxis: {
              tickAmount: 2,
            },
          },
        }
      ]
    },
  };

  const impressionsSum = calculateSum(metricsData?.currentGSCData?.map(el => el?.impressions));
  const clickSum = calculateSum(metricsData?.currentGSCData?.map(el => el?.clicks));

  const positionlength = metricsData?.currentGSCData?.length;
  const ctrPercentage = metricsData?.currentGSCData?.map(item => item?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
  const ctrSumPercentage = ctrPercentage / positionlength;

  // Total position
  const positionSum = calculateSum(metricsData?.currentGSCData?.map(el => el?.position));
  const positionSumPercentage = positionSum / positionlength;

  const deviceCategory = [
    { label: 'Category1', value: 'category1' },
    { label: 'Category2', value: 'category2' }
  ]

  const countryData = [
    { label: 'India', value: 'India' },
    { label: 'Australia', value: 'Australia' }
  ]

  const metricsDataList = [
    { key: 'impressions', label: 'Impressions', count: formatCash(impressionsSum) },
    { key: 'clicks', label: 'Clicks', count: formatCash(clickSum) },
    { key: 'ctr', label: 'Site CTR', count: ctrSumPercentage ? Number(ctrSumPercentage)?.toFixed(1) : 0 },
    { key: 'position', label: 'Average Position', count: positionSumPercentage ? formatCash(positionSumPercentage)?.toFixed(1) : 0 },
  ];

  return (
    <div className='section-block'>
      <div className='card metrics-card text-start p-4 pb-2 pt-3'>
        <div className='row align-items-center mb-3 g-3'>
          <div className='col-md-6'>
            <div className='metrics-box-wrapper'>
              {isArrayValid(metricsDataList)?.map(item => (
                <div className={`metrics-box ${activeTab?.key === item?.key ? 'active' : ''} `} key={item?.key} onClick={() => setActiveTab(activeTab?.key === item?.key ? null : item)}>
                  <h2>{item?.count ? item?.count : 0}{item?.key === 'ctr' ? "%" : ''}</h2>
                  <span>{item?.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className='col-md-6'>
            <div className='search-type-dropdown'>
              <h6 className='dropdown-title'>Search Type:</h6>
              <SearchSelect
                options={deviceData || []}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={selectDevice}
                placeholder="Device"
                onChange={(el) => setSelectDevice(el)}
                formatOptionLabel={(chartdata) => (
                  <div className="item-name">
                    {chartdata?.label}
                  </div>
                )}
                maxMenuHeight={185}
                className="device-dropdown-menu"
                components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
              />
              <SearchSelect
                options={countryData || []}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={selectCountry}
                placeholder="Country"
                onChange={(el) => setSelectCountry(el)}
                formatOptionLabel={(chartdata) => (
                  <div className="item-name">
                    {chartdata?.label}
                  </div>
                )}
                maxMenuHeight={185}
                className="country-dropdown-menu"
                components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
              />
              <SearchSelect
                options={deviceCategory || []}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={selectDeviceCategory}
                placeholder="Device Category"
                onChange={(el) => setSelectDeviceCategory(el)}
                formatOptionLabel={(chartdata) => (
                  <div className="item-name">
                    {chartdata?.label}
                  </div>
                )}
                maxMenuHeight={185}
                className="device-category-dropdown"
                components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
              />
            </div>
          </div>
        </div>
        {loading ?
          <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={activeTab ? activeSeries : chartseries} height={300} />
          </div>
        }
      </div>
    </div>
  )
}

export default MetricsChartCard
