import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { errorToast, formatCash, isArrayValid, textCapitalize } from '../../helper';
import { useParams } from 'react-router-dom';
import { AuditHealthScore } from '../../services/client-dashboard';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import ToolTipCustom from '../../components/tooltip';
import { PlanAccessImage, NodataImage, UpgradePlanImage, DashboardViewBtn } from '../../components/icons/icons';

const HealthScore = ({ connectionFlag }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const website_audit = localStorage.getItem('website_audit');

  useEffect(() => {
    if (connectionFlag?.seo_status === 2 && website_audit === "true") {
      fetchHealthScore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const fetchHealthScore = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditHealthScore(atob(id));
      if (status === 200) {
        const dataList = data?.data && Object.entries(data?.data)?.map(([keyName, values]) => {
          return {
            keyName,
            values
          };
        });
        setChartData(dataList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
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
        padding: { top: 0, bottom: -40 },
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
              height: '250px',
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
      <div className='card mb-0 health-score-card'>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>health score</h6>
          <div className='ms-auto'>
            <DashboardViewBtn name='seo-audit' />
          </div>
          <ToolTipCustom values="Health Score data is shown from the latest crawl and can't be date specific." icons={<i className="ri-information-fill"></i>} />
        </div>
        <div className='card-body p-3'>
          {website_audit === 'false' ? <UpgradePlanImage /> :
            connectionFlag?.seo_status == 2 ? <>{loading ?
              <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
              chartData?.length > 0 ?
                <>
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={220} />
                  </div>

                </>
                :
                <NodataImage />
            }</> : <PlanAccessImage name='seo-audit' />}
        </div>
      </div >
    </>
  )
}

export default HealthScore
