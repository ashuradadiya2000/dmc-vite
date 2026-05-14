import moment from 'moment';
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../helper';
import { isVisible } from '../../data';

const FollowUnfollowChart = ({ data, currentItem, loading }) => {

  const chartDataList = {
    series: isArrayValid(currentItem?.tabs)?.map(({ label, value }) => ({
      name: label,
      type: 'line',
      data: isArrayValid(data)?.map((ele) =>
        value === 'unfollower' ? (ele?.[value] ?? 0) * -1 : (ele?.[value] ?? 0)
      ),
      show: isVisible(currentItem?.tabs, value),
    })),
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
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        padding: {
          top: 0,
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: [2, 2],
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          rotate: 0
        },
        tickAmount: 6,
        categories: data?.map((ele) => moment(ele?.date).format('DD MMM YYYY')),
      },
      colors: ['#0d23ac', '#dc3545'],
      responsive: [
        {
          breakpoint: 767,
          options: {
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
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>FOLLOWS | UNFOLLOWS </h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          data?.length > 0 ?
            <div className='card-body p-3'>
              <div id="weekchart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='line' height={235} />
              </div>
            </div>
            :
            <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default FollowUnfollowChart
