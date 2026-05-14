import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { errorToast, formatCash, isArrayValid } from '../../helper';
import { Nav, Tab } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GetGoogleCredentials, MetaGetAccount } from '../../services/google-api';
import { GadsOverview } from '../../services/google-ads';
import moment from 'moment';
import { FbMetaOverviewDashboard } from '../../services/facebook-meta';
import { PlanAccessImage, NodataImage, UpgradePlanImage, DashboardViewBtn } from '../../components/icons/icons';

const AdsCharts = ({ connectionFlag, dateList }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [gadsChartData, setGadsChartData] = useState([]);
  const [propertiesId, setPropertiesId] = useState('');
  const [fbAdsChartData, setFbAdsChartData] = useState([]);
  const [fbPropertiesId, setFbPropertiesId] = useState('');
  const [activeTab, setActiveTab] = useState('meta_ads');
  const paid_ads = localStorage.getItem('paid_ads');
  const controller = new AbortController();
  const [expireToken, setExpireToken] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (connectionFlag?.is_g_ads === 1 && paid_ads === 'true') {
      GetGAdsCredentials();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const GetGAdsCredentials = async () => {
    setPropertiesId('');
    setGadsChartData([]);
    try {
      setLoading(true);
      var { data, status } = await GetGoogleCredentials(atob(id));
      if (status === 200) {
        setPropertiesId(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (propertiesId?.g_ads_customer_id) {
      CampaignsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId])

  const CampaignsList = async () => {
    setGadsChartData([]);
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        customer_id: propertiesId?.g_ads_customer_id,
        manager_id: propertiesId?.g_ads_manager_id,
        date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await GadsOverview(payload, controller);
      if (status === 200) {
        const arrData = {
          Clicks: data && data?.curr_data?.clicks,
          CTR: data && data?.curr_data?.ctr,
          Conv: data && data?.curr_data?.conv,
          Impressions: data && data?.curr_data?.impressions
        };
        const currentList = arrData && Object.entries(arrData)?.map(([keyName, values]) => {
          return {
            keyName,
            values: values
          };
        });
        setGadsChartData(currentList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          gads: error?.response?.data?.message ?? 'GAds something went wrong',
        }));
      }
    }
  };

  useEffect(() => {
    if (connectionFlag?.is_fb_ads === 1 && paid_ads === 'true') {
      FbGetAccounts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const FbGetAccounts = async () => {
    setFbPropertiesId('');
    setFbAdsChartData([]);
    try {
      setLoading(true);
      var { data, status } = await MetaGetAccount(atob(id));
      if (status === 200) {
        setFbPropertiesId(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };
  useEffect(() => {
    if (fbPropertiesId?.fb_acc_id) {
      FbAdsCampaignsList();
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, fbPropertiesId])

  const FbAdsCampaignsList = async () => {
    try {
      setExpireToken('')
      setLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: fbPropertiesId?.fb_acc_id,
        date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbMetaOverviewDashboard(payload, controller);
      if (status === 200) {
        const arrData = {
          Clicks: data?.data && data?.data?.curr_data?.clicks,
          CTR: data?.data && data?.data?.curr_data?.ctr,
          CPM: data?.data && data?.data?.curr_data?.cpm,
          Impressions: data?.data && data?.data?.curr_data?.impressions
        };
        const currentList = arrData && Object.entries(arrData)?.map(([keyName, values]) => {
          return {
            keyName,
            values: values
          };
        });
        setFbAdsChartData(currentList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.status === 418 || error?.response?.data?.data?.error?.code === 100 || error?.response?.data?.data?.error?.error_subcode === 492) {
        setExpireToken(error?.response?.data)
      } else if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          fbAds: error?.response?.data?.message ?? 'GAds something went wrong',
        }));
      }
    }
  };

  const chartDataList = (dataList) => {
    const validData = isArrayValid(dataList);

    const seriesData = validData?.map((ele) => ele?.values ?? '');
    const categoriesData = validData?.map((ele) => ele?.keyName);

    const sharedBarColors = {
      backgroundBarColors: ["#F8F8F8"],
      backgroundBarOpacity: 1
    };

    const gradientColors = [
      {
        offset: 0,
        color: "#B7C7FD",
        opacity: 1
      },
      {
        offset: 180,
        color: "#C5B0F4",
        opacity: 1
      }
    ];

    return {
      series: [
        {
          name: 'Total',
          data: seriesData
        }
      ],
      options: {
        chart: {
          stacked: true,
          toolbar: {
            show: false
          },
          zoom: {
            enabled: false
          }
        },
        dataLabels: {
          enabled: false
        },
        legend: {
          show: true,
          horizontalAlign: 'right',
          position: 'top'
        },
        plotOptions: {
          bar: {
            columnWidth: '40px',
            borderRadius: 20,
            borderRadiusApplication: "end",
            borderRadiusWhenStacked: "last",
            colors: sharedBarColors
          }
        },
        grid: {
          show: false,
          padding: { top: 0, bottom: -10, left: -10, right: -10 }
        },
        yaxis: {
          axisBorder: { show: false },
          axisTicks: { show: false },
          labels: { show: false }
        },
        xaxis: {
          axisBorder: { show: false },
          axisTicks: { show: false },
          labels: { rotate: 0 },
          categories: categoriesData
        },
        fill: {
          opacity: 1,
          type: "gradient",
          gradient: {
            type: "vertical",
            shadeIntensity: 1,
            opacityFrom: 0.7,
            opacityTo: 0.9,
            colorStops: gradientColors
          }
        },
        tooltip: {
          y: {
            formatter: function (value) {
              return formatCash(value);
            }
          }
        },
        colors: ['#5BD982', '#FD6257'],
        responsive: [
          {
            breakpoint: 767,
            options: {
              chart: { height: '200px' },
              plotOptions: {
                bar: {
                  columnWidth: '15px',
                  colors: {
                    backgroundBarRadius: 7
                  }
                }
              }
            }
          }
        ]
      }
    };
  };

  const MetaAdsChart = chartDataList(fbAdsChartData);
  const GAdsChart = chartDataList(gadsChartData);

  return (
    <>
      <div className='card mb-0 meta-googleads-chart'>
        <Tab.Container id="left-tabs-example" defaultActiveKey='meta_ads' className='metaads-tabs' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
          <div className='title-text py-2'>
            <Nav variant="pills" className="disavow-tab-column mb-0">
              <Nav.Item>
                <Nav.Link eventKey="meta_ads">Meta Ads</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="google_ads">Google Ads</Nav.Link>
              </Nav.Item>
              <Nav.Item className='ms-auto me-0'>
                <DashboardViewBtn name={activeTab === 'meta_ads' ? 'facebook' : 'google-ads'} />
              </Nav.Item>
            </Nav>
          </div>
          <div className='card-body p-3'>
            <Tab.Content>
              <Tab.Pane eventKey="meta_ads">
                {errorMessage?.fbAds ? <div className="nodata-found text-danger">{errorMessage?.fbAds}</div> : paid_ads === 'false' ? <UpgradePlanImage /> : connectionFlag?.is_fb_ads == 1 ? <>{fbAdsChartData?.length > 0 ?
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={MetaAdsChart.options} series={MetaAdsChart.series} type='bar' height={285} />
                  </div>
                  : expireToken?.message ? <div className="nodata-found text-danger">{expireToken?.message}</div> : <NodataImage />
                }</> : <PlanAccessImage name='facebook' />}
              </Tab.Pane>
              <Tab.Pane eventKey="google_ads">
                {errorMessage?.gads ? <div className="nodata-found text-danger">{errorMessage?.gads}</div> : paid_ads === 'false' ? <UpgradePlanImage /> : connectionFlag?.is_g_ads == 1 ? <> {gadsChartData?.length > 0 ?
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={GAdsChart.options} series={GAdsChart.series} type='bar' height={285} />
                  </div>
                  :
                  <NodataImage />
                }</> : <PlanAccessImage name='google-ads' />}
              </Tab.Pane>
            </Tab.Content>
          </div>
        </Tab.Container>
      </div>
    </>
  )
}

export default AdsCharts
