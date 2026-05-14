import React, { useEffect, useState } from 'react';
import { formatCash, isArrayValid } from '../../../../../helper';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import { useParams } from 'react-router-dom';
import { FbMetaCampaignsMatrix, FbMetaCampaignsOverview } from '../../../../../services/facebook-meta';
import OverViewStatusData from './overview-chart-status';
import AgeChart from './age-chart';
const OverViewData = ({ accountId, loadingGraph, campaignsGraph, dateList, selectChartStatus }) => {
  const { id } = useParams();
  const [campaignChart, setCampaignChart] = useState([]);
  const [campaignChartData, setCampaignChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMatrix, setLoadingMatrix] = useState(false);
  const meta_accountid = localStorage.getItem('meta_accountid');

  useEffect(() => {
    if (meta_accountid) {
      FbGetCampaignsOverview();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const FbGetCampaignsOverview = async () => {
    setCampaignChart([]);
    try {
      setLoading(true);
      const payload = {
        account_id: meta_accountid,
        project_id: atob(id),
        date_range: 'maximum',
      }
      var { data, status } = await FbMetaCampaignsOverview(payload);
      if (status === 200) {
        GroupList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  useEffect(() => {
    if (meta_accountid) {
      FbGetCampaignsMatrix();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId, dateList, selectChartStatus])
  
  const FbGetCampaignsMatrix = async () => {
    setCampaignChartData([]);
    try {
      setLoadingMatrix(true);
      const payload = {
        account_id: meta_accountid,
        project_id: atob(id),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
        is_summary: true,
      }
      var { data, status } = await FbMetaCampaignsMatrix(payload);
      if (status === 200) {
        setCampaignChartData(data?.data);
      }
      setLoadingMatrix(false);
    } catch (error) {
      setLoadingMatrix(false);
       
    }
  };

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
  
  const [line1, setLine1] = useState({
    label: 'CTR',
    value: 'ctr',
  });
  const [line2, setLine2] = useState({
    label: 'Link Clicks',
    value: 'link_clicks'
  });
  const [line3, setLine3] = useState({
    label: 'Impressions',
    value: 'impressions'
  });
  const [line4, setLine4] = useState({
    label: 'Spend',
    value: 'spend'
  });

  const chartDate = {
    series: [
      {
        name: line1?.label ?? "CTR",
        type: line1?.label === "CTR" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line1?.value] ?? 0),
      }, {
        name: line2?.label ?? 'Link Clicks',
        type: line2?.label === "CTR" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line2?.value] ?? 0),
      }, {
        name: line3?.label ?? 'Impressions',
        type: line3?.label === "CTR" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line3?.value] ?? 0),
      }, {
        name: line4?.label ?? 'Spend',
        type: line4?.label === "CTR" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line4?.value] ?? 0),
      }
    ],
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
        width: [
          line1?.label === "CTR" ? '2' : '4',
          line2?.label === "CTR" ? '2' : '4',
          line3?.label === "CTR" ? '2' : '4',
          line4?.label === "CTR" ? '2' : '4'
        ],
        colors: [
          line1?.label === "CTR" ? '#0015a7' : 'transparent',
          line2?.label === "CTR" ? '#0015a7' : 'transparent',
          line3?.label === "CTR" ? '#0015a7' : 'transparent',
          line4?.label === "CTR" ? '#0015a7' : 'transparent'
        ],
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
        // type: 'datetime',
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
      yaxis: [
        {
          seriesName: line1?.label ?? "CTR",
          axisBorder: {
            show: true,
            color: '#0015a7',
          },
          labels: {
            style: {
              colors: '#0015a7',
            },
            formatter: function (value) {
              if (line1?.label === "CTR") {
                return value + "%";
              } else {
                return formatCash(value?.toFixed(2));
              }
            },
          },
          opposite: false,
        },
        {
          seriesName: line2?.label ?? 'Link Clicks',
          axisBorder: {
            show: true,
            color: '#385af9',
          },
          labels: {
            style: {
              colors: '#385af9',
            },
            formatter: function (value) {
              if (line2?.label === "CTR") {
                return value + "%";
              } else {
                return formatCash(value?.toFixed(2));
              }
            },
          },
        },
        {
          seriesName: line3?.label ?? 'Impressions',
          opposite: true,
          axisBorder: {
            show: true,
            color: '#10aef1',
          },
          labels: {
            style: {
              colors: '#10aef1',
            },
            formatter: function (value) {
              if (line3?.label === "CTR") {
                return value + "%";
              } else {
                return formatCash(value?.toFixed(2));
              }
            },
          },
          show: true,
        },
        {
          seriesName: line4?.label ?? 'Spend',
          opposite: true,
          axisBorder: {
            show: true,
            color: '#93bde1',
          },
          labels: {
            style: {
              colors: '#93bde1',
            },
            formatter: function (value) {
              if (line4?.label === "CTR") {
                return value + "%";
              } else {
                return formatCash(value?.toFixed(2));
              }
            },
          },
          show: true,
        },
      ],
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
      <OverViewStatusData
        campaignChartData={campaignChartData}
        line1={line1}
        setLine1={setLine1}
        line2={line2}
        setLine2={setLine2}
        line3={line3}
        setLine3={setLine3}
        line4={line4}
        setLine4={setLine4}
        loadingMatrix={loadingMatrix}
      />
      <div className='row g-3 mb-3'>
        <div className='col-xl-8'>
          <div className='mb-0 card platForm-card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>ACCOUNT OVERVIEW</h6>
            </div>
            <div className='card-body p-3'>
              {loading ? <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> : <>
                {campaignChart?.length > 0 ?
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDate?.options} series={chartDate?.series} height={400} />
                  </div> : <div className='page-loading'><h6>No Data Found</h6></div>}
              </>}
            </div>
          </div>
        </div>
        <div className='col-xl-4'>
          <div className='mb-0 card platForm-card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>Audience Demographics</h6>
            </div>
            <div className='card-body p-3'>
              <AgeChart campaignsGraph={campaignsGraph} loadingData={loadingGraph} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OverViewData
