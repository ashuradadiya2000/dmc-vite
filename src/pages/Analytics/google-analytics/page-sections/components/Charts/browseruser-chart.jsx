import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { GaBrowser } from '../../../../../../services/google-analytics';
import moment from 'moment';
import { useParams } from 'react-router-dom';

const BrowserUserChart = ({ dateList, propertiesId }) => {
  const { id } = useParams();
  const [loadingData, setLoadingData] = useState(false);
  const [browserList, setBrowserList] = useState([]);
  const google_property_id = localStorage.getItem('google_property_id');
  useEffect(() => {
    if (google_property_id) {
      GoogleBrowser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  // ga-countries Api
  const GoogleBrowser = async () => {
    try {
      if (propertiesId) {
        setLoadingData(true);
        const formData = new FormData();
        formData.append('propertyId', google_property_id);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaBrowser(formData);
        if (status === 200) {
          // toast.success(data?.message);
          const currentList = data?.data?.currentDevices && Object.entries(data?.data?.currentDevices)?.map(([browserName, values]) => {
            return {
              browserName,
              ...values
            };
          });
          setBrowserList(currentList);
        }
        setLoadingData(false);
      }
    } catch (error) {
      setLoadingData(false);
    }
  };

  const chartDataList = {
    series: [
      {
        name: 'Active Users',
        data: isArrayValid(browserList)?.map((ele) => ele?.activeUsers ?? []),
      }
    ],
    options: {
      chart: {
        width: "100%",
        type: "bar",
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      plotOptions: {
        bar: {
          barHeight: '20px',
          horizontal: true,
          dataLabels: {
            position: 'top',
          },
        }
      },
      dataLabels: {
        enabled: false,
        offsetX: 25,
        style: {
          fontSize: '12px',
          colors: ['#ffffff'],
          fontWeight: '500'
        }
      },
      stroke: {
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        categories: isArrayValid(browserList)?.map((ele) => ele?.browserName ?? []),
      },
      legend: {
        position: "right",
        verticalAlign: "top",
        containerMargin: {
          left: 35,
          right: 60
        }
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 250
            },
            plotOptions: {
              bar: {
                borderRadius: 4,
                borderRadiusApplication: "end",
                borderRadiusWhenStacked: "last",
                columnWidth: '10px',
                horizontal: false
              }
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ],
    }
  };

  return (
    <>
      <div className='card metrics-card'>
        {loadingData ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          browserList?.length > 0 ? <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={400} />
          </div> : <div className='page-loading'>No Data Found</div>
        }
      </div>
    </>
  )
}

export default BrowserUserChart
