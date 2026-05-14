import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid, textCapitalize } from '../../../helper';
import { useParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import ToolTipCustom from '../../../components/tooltip';
import healthScoreData from '../ClientSideDashboard/json/health-score-data.json'; // Import the JSON file

const HealthScore = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (id ) {
      fetchHealthScore(); 
    }
  }, [id]);
 

  const fetchHealthScore = () => {
    setLoading(true);
    setTimeout(() => {
      const dataList = Object.entries(healthScoreData)?.map(([keyName, values]) => {
        return {
          keyName,
          values
        };
      });
      setChartData(dataList);
      setLoading(false);
    }, 1000);
  };

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => textCapitalize(ele?.keyName) ?? ''),
      colors: ['#F68E88', '#F8E59D', '#EEC3FE', '#D6DBDE'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'top',
      },
      grid: {
        padding: { top:0, bottom: -40 },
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
                  return formatCash(w.globals.seriesTotals.reduce((a, b) => a + b, 0));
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
              height: '150px',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '200px',
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='card mb-0 font-18'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>Health Score</h6>
          <ToolTipCustom values="Health Score data is shown from the latest crawl and can't be date specific." icons={<i className="ri-information-fill"></i>} />
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            chartData?.length > 0 ?
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={220} />
              </div>
              :
              <div className='page-loading'><h6>No results found</h6></div>
          }
        </div>
      </div>
    </>
  )
}

export default HealthScore;
