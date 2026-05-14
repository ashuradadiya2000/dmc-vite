import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid, textCapitalize } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';

const LinkAttributesChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    if (data) {
      const dataList = data && Object.entries(data)?.map(([name, values]) => {
        return {
          name,
          values
        };
      });
      setChartData(dataList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.name ?? ''),
      colors: ['#3C226B', '#C987C1', '#FFB867', '#6DBFFF', '#7FD5B9', '#7FD5B9', '#DBE5FC'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'left',
        show: false,
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        show: true,
        padding: { top: 0, bottom: -10, left: -5, right: -5 },
      },
      plotOptions: {
        pie: {
          donut: {
            size: "60%",
            labels: {
              show: true,
              name: {
                show: false,
              },
              value: {
                show: true,
              },
              total: {
                show: true,
                label: "Total",
                formatter: function (w) {
                  return w.globals.seriesTotals.reduce((a, b) => {
                    return formatCash(a + b);
                  }, 0);
                },
              },
            },
          },
        },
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
          breakpoint: 1499,
          options: {
            chart: {
              height: '250px',
              width: '250px'
            },
          },
        },

        {
          breakpoint: 1230,
          options: {
            chart: {
              height: '200px',
              width: '200px'
            },
          },
        }
      ]
    },
  };
  
  const chartColors = ['#3C226B', '#C987C1', '#FFB867', '#6DBFFF', '#7FD5B9', '#7FD5B9', '#DBE5FC'];
  return (
    <>
      <div className='card mb-0 backlink-type-chart'>
        <div className='title-text'>
          <h6 className='mb-0'>LINK ATTRIBUTES</h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          chartData?.length > 0 ?
            <>
              <div className='card-body p-3'>
                <div className='coreweb-legend'>
                  {isArrayValid(chartData)?.map((el, index) => (
                    <>
                      <div className='coreweb-legend-series' key={index}>
                        <span className='coreweb-legend-marker' style={{ "--color": chartColors[index] }}></span>
                        <span className='coreweb-legend-text'>{textCapitalize(el?.name)} <strong>{formatCash(el?.values)}</strong></span>
                      </div>
                    </>
                  ))}
                </div>
                <div id="chart" className='chart-list-wrapper'>
                  <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={300} width={400} />
                </div>
              </div>
            </>
            : <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default LinkAttributesChart
