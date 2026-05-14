import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';
import { isVisible } from '../../data';

const ImpressionChart = ({ currentItem, data, loading }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data?.length > 0) {
      setChartData(data);
    }
  }, [data]);

  const visibleTabs = isArrayValid(currentItem?.tabs)?.filter(({ value }) =>
    isVisible(currentItem?.tabs, value)
  );

  const series = isArrayValid(visibleTabs)?.map(({ value }) =>
    chartData?.reduce((acc, ele) => acc + (ele?.[value] ?? 0), 0)
  );

  const circleChart = {
    series,
    options: {
      labels: visibleTabs?.map(({ label }) => label),
      colors: ['#003f5c', '#ffa600'],
      stroke: {
        width: 2,
        colors: ['#ffffff']
      },
      grid: {
        padding: {
          top: 0,
          bottom: -10,
        }
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      responsive: [
        {
          breakpoint: 1200,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 200
            },
            legend: {
              position: 'bottom',
            },
          },
        }
      ]
    },
  };

  return (
    <div className='analytics-card card mb-0'>
      <div className='title-text'>
        <h6 className='mb-0'>Impressions</h6>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        chartData?.length > 0 ?
          <div className='card-body p-3'>
            <div id="impressionchart" className='chart-list-wrapper'>
              <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={248} />
            </div>
          </div> :
          <div className='page-loading'><h6>No Data Found</h6></div>
      }
    </div>
  )
}

export default ImpressionChart
