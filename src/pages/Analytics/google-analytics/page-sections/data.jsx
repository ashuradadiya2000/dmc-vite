import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../helper';

export const CommonChart = ({ data = [], loading = false, titleLabel = "", chartKey = "" }) => {
  const chartDataOptions = {
    series: isArrayValid(data)?.map((ele) => parseInt(ele[chartKey]) ?? []),
    options: {
      labels: isArrayValid(data)?.map((ele) => ele?.currentData ?? []),
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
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
              height: 320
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
    <>
      {titleLabel && <div className='title-section'>
        <h2>{titleLabel}</h2>
      </div>}
      <div className='card metrics-card'>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          data?.length > 0 ? <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataOptions?.options} series={chartDataOptions?.series} type='donut' height={400} />
          </div> : <div className='page-loading'>No Data Found</div>
        }
      </div>
    </>
  )
}
