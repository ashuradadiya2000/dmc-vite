import { useEffect, useState } from 'react';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../helper';
import { isVisible } from '../../data';

const OverChartData = ({ data, currentItem }) => {
  const [campaignChart, setCampaignChart] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) {
      GroupList(data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const GroupList = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.clicks > 0 || item?.cost_per_link_clicks > 0 || item?.cpc > 0 || item?.cpm > 0 || item?.cpp > 0 || item?.ctr > 0 || item?.impressions > 0 || item?.link_clicks > 0 || item?.reach > 0 || item?.spend > 0) {
        filterdList?.push(item)
      }
    }
    const sortArray = filterdList?.sort(function (a, b) {
      var dateA = a?.date_start;
      var dateB = b?.date_start;
      if (dateA < dateB) {
        return -1;
      } else if (dateA == dateB) {
        return 0;
      } else {
        return 1;
      }
    });
    setCampaignChart(sortArray);
  }

  const tabsList = currentItem?.tabs?.length > 0 ? currentItem?.tabs : [];
  const colors = ['#0015a7', '#385af9', '#10aef1', '#93bde1'];

  const chartDate = {
    series: isArrayValid(tabsList)?.map((line, index) => ({
      name: line?.label || `Line ${index + 1}`,
      type: ['CTR'].includes(line?.label) ? 'line' : 'column',
      data: isArrayValid(campaignChart)?.map((ele) => ele[line?.value] ?? 0),
      show: isVisible(currentItem?.tabs, line?.value),
    })),
    options: {
      chart: {
        height: 420,
        type: 'bar',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      stroke: {
        show: true,
        width: tabsList?.map(tab => tab?.label === "CTR" ? 2 : 4),
        colors: tabsList?.map(tab => tab?.label === "CTR" ? '#0015a7' : 'transparent'),
      },
      plotOptions: {
        bar: {
          columnWidth: '18px',
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
          tooltip: {
            y: {
              formatter: function (value) {
                return formatCash(value?.toFixed(2));
              }
            },
          },
        },
      },
      markers: {
        size: 5,
        hover: {
          size: 6,
        },
      },
      grid: {
        yaxis: {
          lines: {
            show: false
          }
        },
        padding: {
          bottom: 0,
        }
      },
      fill: {
        opacity: 1
      },

      xaxis: {
        categories: isArrayValid(campaignChart)?.map((ele) => {
          return moment(ele?.date_start).format('MMM YYYY')
        }),
        labels: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        tickPlacement: campaignChart?.length > 1 ? 'between' : 'on',
        tickAmount: 4,
      },
      yaxis: isArrayValid(tabsList)?.map((line, index) => {
        const isVisibleTab = isVisible(currentItem?.tabs, line?.value);
        const isPercentage = line?.label === "CTR"; // Check by label
        const color = colors[index] || '#000';

        return {
          seriesName: line?.label,
          show: isVisibleTab,
          opposite: index >= 2,
          min: 0,
          axisTicks: { show: true },
          axisBorder: {
            show: true,
            color,
          },
          labels: {
            style: { colors: color },
            formatter: (value) => isPercentage
              ? `${value}%`
              : formatCash(value?.toFixed(2)),
          },
        };
      }),
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      colors: ['#0015a7', '#385af9', '#10aef1', '#93bde1'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 200,
            },
            plotOptions: {
              bar: {
                borderRadius: 2,
                columnWidth: '7px',
              },
            },
          },
        }
      ]
    },
  };

  return (
    <>
      <div className='card-body p-3'>
        {loading ? <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> : <>
          {campaignChart?.length > 0 ?
            <div id="chart" className='chart-list-wrapper'>
              <ReactApexChart options={chartDate?.options} series={chartDate?.series} height={400} />
            </div> : <div className='page-loading'><h6>No Data Found</h6></div>}
        </>}
      </div>
    </>
  )
}

export default OverChartData
