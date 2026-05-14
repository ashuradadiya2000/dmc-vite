import { useState } from 'react';
import { DateRangeData } from '../data';
import SearchSelect from '../../../components/select';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../helper';
import moment from 'moment';

const SearchVolumeChart = ({ data }) => {
  const [selectDateRange, setSelectDateRange] = useState(DateRangeData[2]);

  const filteredData = (data?.monthly_search || []).slice()?.sort((a, b) => new Date(a?.Month_Year) - new Date(b?.Month_Year))?.slice(-selectDateRange?.value);

  const chartDataList = {
    series: [
      {
        name: 'Active',
        data: isArrayValid(filteredData)?.map((ele) => ele?.searches ?? 0),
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
          columnWidth: '16px',
          borderRadius: 7,
          // borderRadiusApplication: 'end',
          // borderRadiusWhenStacked: 'all',
        },
      },
      grid: {
        borderColor: '#00000033',
        strokeDashArray: 5,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        show: true,
        padding: { top: -20, bottom: -15, right: 0 },
      },
      yaxis: {
        axisBorder: {
          show: false,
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
        // labels: {
        //   rotate: 0
        // },
        categories: isArrayValid(filteredData)?.map((ele) => moment(ele?.Month_Year).format("MMM YYYY")),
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
      colors: ['#6CA1F6'],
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
      <div className='card card-body search-volume-chart'>
        <div className="title-block">
          <h6>Search Volume Trend</h6>
          <SearchSelect
            options={DateRangeData || []}
            getOptionLabel={(opt) => opt?.label}
            getOptionValue={(opt) => opt?.value}
            value={selectDateRange ?? ''}
            onChange={(el) => setSelectDateRange(el)}
            placeholder="Select daterange"
            maxMenuHeight={150}
            className="daterange-dropdown-list ms-auto"
          />
        </div>
        <div className='chart-list-wrapper'>
          <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={212} />
        </div>
      </div>
    </>
  )
}

export default SearchVolumeChart