import React, { useEffect, useState } from 'react';
import { formatCash, handleMultiSelectChange } from '../../../../../helper';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import SearchSelect from '../../../../../components/select';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
import { FbMetaCampaignsChart, FbMetaCampaignsName } from '../../../../../services/facebook-meta';
import { useParams } from 'react-router-dom';
const CampaignsChartData = ({ accountId }) => {
  const { id } = useParams();
  const [campaignChart, setCampaignChart] = useState([]);
  const [loadingName, setLoadingName] = useState(false);
  const [loading, setLoading] = useState(false);
  const meta_accountid = localStorage.getItem('meta_accountid');
  const [campaignsName, setCampaignsName] = useState([]);
  const [selectCampaignsName, setSelectCampaignsName] = useState([]);

  useEffect(() => {
    if (selectCampaignsName) {
      const selectValue = (campaignsName || [])[0] || {};
      setSelectCampaignsName({
        name: selectValue?.name ?? 'Select campaigns name',
        effective_status: selectValue?.effective_status ?? '',
        id: selectValue?.id ?? ''
      });
    }
  }, [campaignsName]);


  const [line, setLine] = useState([{
    label: 'Clicks',
    value: 'clicks'
  }]);
  // console.log("line",line);

  useEffect(() => {
    if (meta_accountid) {
      FbCampaignsName();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId])

  const FbCampaignsName = async () => {
    setCampaignChart([]);
    try {
      setLoadingName(true);
      const payload = {
        account_id: meta_accountid,
        project_id: atob(id),
      }
      var { data, status } = await FbMetaCampaignsName(payload);
      if (status === 200) {
        setCampaignsName(data?.data);
      }
      setLoadingName(false);
    } catch (error) {
      setLoadingName(false);
       
    }
  };

  useEffect(() => {
    if (selectCampaignsName) {
      FbGetCampaignsChart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCampaignsName])

  const FbGetCampaignsChart = async () => {
    try {
      if (selectCampaignsName?.id) {
        setLoading(true);
        const payload = {
          campaign_id: selectCampaignsName?.id,
          project_id: atob(id),
          date_range: 'maximum',
        }
        var { data, status } = await FbMetaCampaignsChart(payload);
        if (status === 200) {
          setCampaignChart(data?.data);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
       
    }
  };

  const chartdata = [
    { value: 'clicks', label: "Clicks" },
    { value: 'impressions', label: "Impressions" },
    { value: 'cpc', label: "CPC" },
    { value: 'cpm', label: "CPM" },
    { value: 'cpp', label: "CPP" },
    { value: 'ctr', label: "CTR" },
    // { value:'cost_per_result_value', label: "Cost Per Result"},
    { value: 'reach', label: "Reach" },
    { value: 'spend', label: "Spend" },
    // { value:'result_value', label: "Result Value"}
  ]

  const chartDate = {
    series: [
      {
        name: 'Clicks',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.clicks),
        show: line?.find((item) => item?.value === 'clicks') ? true : false
      },
      {
        name: 'Impressions',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.impressions),
        show: line?.find((item) => item?.value === 'impressions') ? true : false
      },
      {
        name: 'CPC',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.cpc),
        show: line?.find((item) => item?.value === 'cpc') ? true : false
      }, {
        name: 'CPM',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.cpm),
        show: line?.find((item) => item?.value === 'cpm') ? true : false
      }, {
        name: 'CPP',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.cpp),
        show: line?.find((item) => item?.value === 'cpp') ? true : false
      }, {
        name: 'CTR',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.ctr),
        show: line?.find((item) => item?.value === 'ctr') ? true : false
      },
      {
        name: 'Reach',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.reach),
        show: line?.find((item) => item?.value === 'reach') ? true : false
      }, {
        name: 'Spend',
        type: 'column',
        data: campaignChart?.map((ele) => ele?.spend),
        show: line?.find((item) => item?.value === 'spend') ? true : false
      },
    ],
    states: {
      hover: {
        filter: {
          type: 'lighten',
          value: 0.15,
        },
        options: {
          class: 'custom-hover-class'
        }
      }
    },
    options: {
      series: {
        align: "center"
      },
      chart: {
        type: 'column',
        height: 300,
        width: '100%',
        toolbar: {
          show: false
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
      legend: {
        show: false
      },
      dataLabels: {
        enabled: false,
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
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
      },
      markers: {
        size: 5,
        hover: {
          size: 6,
        },
      },
      xaxis: {
        categories: campaignChart?.map((ele) => moment(ele?.date_start).format('MMM YYYY')),
      },
      yaxis: {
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
      colors: ['#6D597A', '#CFBAF0', ' #2D023D', '#003049', '#D62828', '#F77f00', '#Fcbf49', '#eae2b7'],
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

  const getStatusColor = (status) => ({
    'ACTIVE': '#4CAF50',
    'PAUSED': '#FFC107',
    'DELETED': '#F44336',
    'PENDING_REVIEW': '#2196F3',
    'DISAPPROVED': '#FF5722',
    'PREAPPROVED': '#8BC34A',
    'PENDING_BILLING_INFO': '#FF9800',
    'CAMPAIGN_PAUSED': '#9E9E9E',
    'ARCHIVED': '#607D8B',
    'ADSET_PAUSED': '#E91E63',
    'IN_PROCESS': '#00BCD4',
    'WITH_ISSUES': '#795548',
  }[status] || 'grey');

  const handleChange = (selected) => {
    handleMultiSelectChange(line, selected, setLine);
  };
  
  return (
    <>
      {loadingName ? <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        loading ? <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> : <>
          {campaignChart?.length > 0 ? <>
            <div className='row mb-2 g-3 g-lg-4'>
              <div className='col-sm-6'>
                <div className='select-chart-dropdown m-0'>
                  <SearchSelect
                    options={campaignsName || []}
                    getOptionLabel={(opt) => opt?.name}
                    getOptionValue={(opt) => opt?.id}
                    onChange={(item) => {
                      setSelectCampaignsName(item);
                    }}
                    placeholder="Select campaigns name"
                    formatOptionLabel={campaignsName => (
                      <div className="project-item">
                        {campaignsName?.effective_status && (
                          <OverlayTrigger
                            key="tooltip"
                            overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{campaignsName?.effective_status}</Tooltip>}
                          >
                            <div className='text-center me-1'>
                              <svg xmlns="http://www.w3.org/2000/svg" width="22.925" height="22.925" viewBox="0 0 22.925 22.925">
                                <g id="Icon_ion-ios-rocket" data-name="Icon ion-ios-rocket" transform="translate(0.716 11.473) rotate(-45)">
                                  <path id="Path_30878" data-name="Path 30878" d="M15.124.206A.161.161,0,0,0,15,.082C13.016-.4,8.423,1.328,5.935,3.816A10.755,10.755,0,0,0,4.726,5.245a4.5,4.5,0,0,0-2.189.274C.692,6.33.155,8.449,0,9.359a.327.327,0,0,0,.358.38l2.963-.325a6.588,6.588,0,0,0,.04.669.663.663,0,0,0,.194.406l1.147,1.147a.663.663,0,0,0,.406.194,6.575,6.575,0,0,0,.665.04l-.325,2.96a.327.327,0,0,0,.38.358c.91-.146,3.033-.683,3.84-2.528a4.521,4.521,0,0,0,.278-2.181,10.773,10.773,0,0,0,1.432-1.209c2.5-2.485,4.22-6.975,3.742-9.062ZM9.161,6.049a1.561,1.561,0,1,1,2.207,0A1.559,1.559,0,0,1,9.161,6.049Z" transform="translate(0 0)" fill={getStatusColor(campaignsName?.effective_status)} stroke="#000" strokeWidth="0.5" />
                                  <path id="Path_30879" data-name="Path 30879" d="M3.369,1.773a1.386,1.386,0,0,1-.723.292A.983.983,0,0,1,1.513.933,1.359,1.359,0,0,1,1.8.213l0,0A.122.122,0,0,0,1.7,0,1.68,1.68,0,0,0,.72.48c-.658.658-.72,3.1-.72,3.1s2.444-.062,3.1-.72a1.669,1.669,0,0,0,.479-.983A.125.125,0,0,0,3.369,1.773Z" transform="translate(1.258 10.377)" fill="#FAD148" stroke="#000" strokeWidth="0.5" />
                                </g>
                              </svg>
                            </div>
                            {/* <span className='circle-bg' style={{backgroundColor: getStatusColor(campaignsName?.effective_status)}}></span> */}
                          </OverlayTrigger>
                        )}
                        <span>{campaignsName?.name}</span>
                      </div>
                    )}
                    value={selectCampaignsName}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
              <div className='col-sm-6'>
                <div className='select-chart-dropdown mb-0'>
                  <SearchSelect
                    options={chartdata || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={line}
                    isMulti
                    placeholder="Select Status"
                    onChange={handleChange}
                    formatOptionLabel={(chartdata) => (
                      <div className="item-name">
                        {chartdata?.label}
                      </div>
                    )}
                    closeMenuOnSelect={false}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
            </div>
            <div id="chart" className='chart-list-wrapper'>
              <ReactApexChart options={chartDate?.options} series={chartDate?.series?.filter((ele) => ele?.show)} height={320} />
            </div>
          </> : <div className='page-loading'><h6>No Data Found</h6></div>}
        </>
      }
    </>
  )
}

export default CampaignsChartData
