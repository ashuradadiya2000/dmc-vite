import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import ErrorsIcon from "../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../assets/images/warnings.png";
import { useParams } from 'react-router-dom';
import { AuditDbImagesList } from '../../../../services/website-audit';
import { Spinner } from 'react-bootstrap';

const ImagesChart = ({ handleSeoFilter, handleCollapse }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [imagesList, setImagesList] = useState(null);
  const GetDashboardList = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditDbImagesList(atob(id));
      if (status === 200) {
        setImagesList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    GetDashboardList();
  }, [id]);

  const chartHttps = {
    series: [imagesList?.warningPR ?? 0, imagesList?.errorPR ?? 0],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 30,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'last',
        },
        radialBar: {
          track: {
            background: "#E7E2E9",
            strokeWidth: '100%',
            margin: 6,
          },
          dataLabels: {
            name: {
              fontSize: '22px',
              show: false,
            },
            value: {
              fontSize: '16px',
              offsetY: 18,
            },
            total: {
              show: true,
              label: '',
              formatter: function (w) {
                const errorValue = w?.config?.series[1];
                return errorValue + '%';
              }
            }
          }
        }
      },
      grid: {
        show: true,
        padding: { top: -10, bottom: -10, left: -10, right: -10 },
      },
      colors: ['#F29C1F', '#AD0E0E'],
      stroke: {
        lineCap: 'round'
      },
      fill: {
        opacity: 1
      },
    },
  };

  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='row align-items-center g-2'>
          <div className='col-sm-5'>
            <div className="link-card">
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartHttps?.options} series={chartHttps?.series} type='radialBar' height={120} />
              </div>
            </div>
          </div>
          <div className='col-sm-7'>
            <div className="image-card-content">
              <ul className='list-item'>
                <li style={{ "--bg-color": "#f15249a6", }}><img src={ErrorsIcon} alt="Errors" /> <span><strong>{imagesList?.errorTotal ?? 0}</strong> Total Errors Found</span></li>
                <li style={{ "--bg-color": "#f0c419a6", }}><img src={WarningsIcon} alt="warnings" /> <span><strong>{imagesList?.warningTotal ?? 0}</strong> Total warnings Found</span></li>
              </ul>
              <a href='#images' className='btn btn-gray btn-sm' onClick={() => { handleSeoFilter("all_issues"); handleCollapse("images") }}>View Details</a>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default ImagesChart
