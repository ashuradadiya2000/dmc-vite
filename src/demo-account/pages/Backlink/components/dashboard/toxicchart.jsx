import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import ExportTableData from '../../../../../components/common-table';

const ToxicChart = ({ data, loading }) => {
  const [chartData, setChartData] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const ToxicName = {
    "high_60_100": "High toxicity",
    "medium_30_59": "Medium toxicity",
    "low_1_29": "Low toxicity",
    "non_toxic_0": "Non toxicity"
  };
  useEffect(() => {
    if (data) {
      const toxicDataList = data && Object.entries(data)?.map(([name, values]) => {
        return {
          name: ToxicName[name],
          values: values
        };
      });
      setChartData(toxicDataList);
    }
  }, [data]);

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.name?.replaceAll('_', ' ') ?? ''),
      colors: ['#FF2323', '#FF6F00', '#FAD148', '#848484'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'left',
      },
      plotOptions: {
        pie: {
          donut: {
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
            },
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
              height: '300px',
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
      <div className='card mb-0 toxic-chart'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>TOXIC BACKLINKS</h6>
          {chartData?.length > 0 && <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="toxic_backlinks"
          />
          }
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            data && Object.keys(data)?.length > 0 ?
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={207} />
              </div>
              :
              <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default ToxicChart
