import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { useParams } from 'react-router-dom';
import { AuditCoreWebList } from '../../../../services/website-audit';
import { Spinner } from 'react-bootstrap';

const CoreWebChart = () => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [coreWebList, setCoreWebList] = useState(null);
  const GetCoreWebList = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditCoreWebList(atob(id));
      if (status === 200) {
        setCoreWebList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    GetCoreWebList();
  }, [id]);

  const chartLcp = {
    series: [coreWebList?.lcpPR ?? 0],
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
        radialBar: {
          track: {
            background: "#E7E2E9",
            strokeWidth: '100%',
            margin: -8,
          },
          hollow: {
            size: '100%',
          },
          dataLabels: {
            show: false,
          },
        },
      },
      grid: {
        show: true,
        padding: { top: -5, bottom: -5, left: -5, right: -5 },
      },
      colors: ['#36b37e'],
      fill: {
        opacity: 1
      },
    },
  };

  const chartFid = {
    series: [coreWebList?.fidPR ?? 0],
    options: {
      plotOptions: {
        radialBar: {
          track: {
            background: "#E7E2E9",
            strokeWidth: '100%',
            margin: -8,
          },
          hollow: {
            size: '100%',
          },
          dataLabels: {
            show: false,
          },
        },
      },
      grid: {
        show: true,
        padding: { top: -5, bottom: -5, left: -5, right: -5 },
      },
      colors: ['#ffb900'],
      fill: {
        opacity: 1
      },
    },
  };

  const chartCls = {
    series: [coreWebList?.clsPR ?? 0],
    options: {
      plotOptions: {
        radialBar: {
          track: {
            background: "#E7E2E9",
            strokeWidth: '100%',
            margin: -8,
          },
          hollow: {
            size: '100%',
          },
          dataLabels: {
            show: false,
          },
        },
      },
      grid: {
        show: true,
        padding: { top: -5, bottom: -5, left: -5, right: -5 },
      },
      colors: ['#ff6976'],
      fill: {
        opacity: 1
      },
    },
  };

  return (
    <>
      <div className='coreweb-title'>
        <p className='mb-0'>Quality of the website user experience</p>
        <div className='coreweb-legend'>
          <div className='coreweb-legend-series'>
            <span className='coreweb-legend-marker' style={{ "--color": `#36b37e` }}></span>
            <span className='coreweb-legend-text'>Great</span>
          </div>
          <div className='coreweb-legend-series'>
            <span className='coreweb-legend-marker' style={{ "--color": `#ffb900` }}></span>
            <span className='coreweb-legend-text'>Needs Improvement</span>
          </div>
          <div className='coreweb-legend-series'>
            <span className='coreweb-legend-marker' style={{ "--color": `#ff6976` }}></span>
            <span className='coreweb-legend-text'>Poor</span>
          </div>
        </div>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='row mb-2'>
          <div className='col-sm-4'>
            <div className="core-web-card" style={{ "--color": `#36b37e` }}>
              <h6>LCP</h6>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartLcp?.options} series={chartLcp?.series} type='radialBar' height={40} width={40} />
              </div>
              <h5>{coreWebList?.lcpSecond ?? 0}</h5>
            </div>
          </div>
          <div className='col-sm-4'>
            <div className="core-web-card" style={{ "--color": `#ffb900` }}>
              <h6>FID</h6>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartFid?.options} series={chartFid?.series} type='radialBar' height={40} width={40} />
              </div>
              <h5>{coreWebList?.fidSecond ?? 0}</h5>
            </div>
          </div>
          <div className='col-sm-4'>
            <div className="core-web-card" style={{ "--color": `#ff6976` }}>
              <h6>CLS</h6>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartCls?.options} series={chartCls?.series} type='radialBar' height={40} width={40} />
              </div>
              <h5>{coreWebList?.clsSecond ?? 0}</h5>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default CoreWebChart
