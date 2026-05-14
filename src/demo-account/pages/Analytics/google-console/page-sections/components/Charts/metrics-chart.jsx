import React from 'react';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../../helper';
import useMediaQuery from '../../../../../../../helper/useMediaQuery';
import chartData from '../../../json/metrics-chart-data.json'; 

const MetricsChart = () => {
  const isMobile = useMediaQuery(768);
  const loading = false; 

  const allDataList = {
    dateMetrics: {
      currentGSCData: chartData.currentGSCData,
    },
  };

  const chartOptions = {
    series: [
      {
        name: "Url Clicks",
        data: isArrayValid(allDataList?.dateMetrics?.currentGSCData)?.map((ele) => ele?.clicks),
      },
      {
        name: "Impressions",
        data: isArrayValid(allDataList?.dateMetrics?.currentGSCData)?.map((ele) => ele?.impressions),
      },
      {
        name: "URL CTR",
        data: isArrayValid(allDataList?.dateMetrics?.currentGSCData)?.map((ele) => ele?.ctr),
      },
      {
        name: "Avg. Position",
        data: isArrayValid(allDataList?.dateMetrics?.currentGSCData)?.map((ele) => ele?.position),
      },
    ],
    options: {
      chart: {
        height: '100%',
        margin: { top: 0 },
        type: 'line',
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      fill: {
        opacity: 1,
      },
      grid: {
        padding: {
          top: 20,
          bottom: -10,
        },
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value?.toFixed(2));
          },
        },
      },
      xaxis: {
        categories: isArrayValid(allDataList?.dateMetrics?.currentGSCData)?.map((ele) => moment(ele?.dimensionType).format('DD MMM YYYY')),
        labels: {
          rotate: 0,
          show: true,
        },
        tickAmount: 6,
        tickPlacement: 'on',
        axisTicks: {
          show: true,
        },
      },
      yaxis: [
        {
          seriesName: 'Url Clicks',
          opposite: false,
          show: !isMobile,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#1a73e8',
          },
          labels: {
            style: {
              colors: '#1a73e8',
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
        {
          seriesName: "Impressions",
          opposite: false,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#d93025',
          },
          labels: {
            style: {
              colors: '#d93025',
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
        {
          seriesName: "URL CTR",
          opposite: true,
          show: !isMobile,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#f9ab00',
          },
          labels: {
            style: {
              colors: '#f9ab00',
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
        {
          seriesName: "Avg. Position",
          opposite: true,
          show: !isMobile,
          axisTicks: {
            show: false,
          },
          axisBorder: {
            show: true,
            color: '#1e8e3e',
          },
          labels: {
            style: {
              colors: '#1e8e3e',
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
      ],
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'left',
        floating: true,
        offsetY: 0,
        offsetX: 0,
      },
      colors: ['#1a73e8', '#d93025', '#f9ab00', '#1e8e3e'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 200,
            },
            grid: {
              padding: {
                top: 30,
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

  return (
    <div className='section-block'>
      <div className='card metrics-card pt-4'>
        {loading ? (
          <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div>
        ) : (
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartOptions.options} series={chartOptions.series} height={400} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricsChart;
