import { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../helper';
import { isVisible } from '../../data';

const LocationChartData = ({ data, currentItem, loading, googleCurrency }) => {
  const [campaignChart, setCampaignChart] = useState([]);

  useEffect(() => {
    if (data?.length > 0) {
      setCampaignChart(data);
    } else {
      setCampaignChart([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const chartDate = {
    series: currentItem?.tabs?.map(({ label, value }) => ({
      name: label,
      type: 'column',
      data: isArrayValid(campaignChart)?.map((ele) => ele?.[value] ?? 0),
      show: isVisible(currentItem?.tabs, value) ? true : false,
    })),
    options: {
      chart: {
        type: 'column',
        height: 400,
        width: '100%',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      plotOptions: {
        bar: {
          columnWidth: '15px',
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last"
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
        show: true,
        padding: { top: 0, bottom: -10 },
      },
      legend: {
        position: "top",
        horizontalAlign: "left",
        show: true
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 1,
        colors: ['transparent']
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        tickPlacement: 'between',
        categories: isArrayValid(campaignChart)?.map((ele) => ele?.location_name?.replaceAll(',', ', ')?.split(' ')),
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
        scrollbar: {
          enabled: true
        },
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
                borderRadius: 3,
                columnWidth: '10px',
              },
            },
          },
        }
      ]
    },
  };

  return (
    <>
      {googleCurrency ?
        data?.length > 0 ? <>
          <div className='card-body pb-0'>
            {loading ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDate?.options} series={chartDate?.series?.filter((ele) => ele?.show)} height={400} />
              </div>
            </>}
          </div>
        </>
          : <div className='page-loading'><h6>No Data Found</h6></div> : <div className='no-connected-project'>This project is not connect with Google ADS.</div>
      }
    </>
  )
}

export default LocationChartData
