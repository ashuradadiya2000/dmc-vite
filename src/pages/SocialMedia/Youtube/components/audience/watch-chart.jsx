import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../../helper';
import ExportTableData from '../../../../../components/common-table';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import { YoutubeWatchTime } from '../../../../../services/youtube';

const WatchChart = ({ acccountConnect, selectCustomDate }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (acccountConnect) {
      GetYoutubeWatchTime();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acccountConnect, selectCustomDate]);

  const GetYoutubeWatchTime = async () => {
    try {
      setLoading(true);
      var { data, status } = await YoutubeWatchTime(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'));
      if (status === 200) {
        setChartData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  const circleChart = {
    series: isArrayValid(chartData)?.map((ele) => ele?.views ?? []),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.subscribed_status ?? []),
      colors: ['#A90D16', '#000000'],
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
      legend: {
        show: false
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
    <div className='card mb-0'>
      <div className='title-text title-tab-block'>
        <h6 className='mb-0'>watch time</h6>
        {chartData?.length > 0 && <ExportTableData
          csvdata={chartData}
          showExport={showExport}
          setShowExport={setShowExport}
          page_name="watchtime_youtube"
        />}
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        chartData?.length > 0 ?
          <div className='card-body p-3'>
            <div className='reach-chart-list'>
              <div className="name-block">
                <h5>{chartData?.length > 0 && formatCash(chartData[0]?.views)}</h5>
                <span style={{ '--color': '#000000' }}>subscribers</span>
              </div>
              <div id="Watchchart" className='chart-list-wrapper'>
                <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={200} />
              </div>
              <div className="name-block">
                <h5>{chartData?.length > 1 && formatCash(chartData[1]?.views)}</h5>
                <span style={{ '--color': '#A90D16' }}>Non-Subscribers</span>
              </div>
            </div>
          </div>
          :
          <div className='page-loading'><h6>No Data Found</h6></div>
      }
    </div>
  )
}

export default WatchChart
