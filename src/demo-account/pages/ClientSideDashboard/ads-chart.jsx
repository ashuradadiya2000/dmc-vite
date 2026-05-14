import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../helper';
import { Nav, Spinner, Tab } from 'react-bootstrap';

const metaAdsData = [
  { keyName: "Clicks", values: 560 },
  { keyName: "CTR", values: 757 },
  { keyName: "CPM", values: 625 },
  { keyName: "Impressions", values: 896 }
];

const googleAdsData = [
  { keyName: "Clicks", values: 400 },
  { keyName: "CTR", values: 500 },
  { keyName: "Conv", values: 600 },
  { keyName: "Impressions", values: 700 }
];

const AdsCharts = () => {
  const [loading, setLoading] = useState(false);
  const [gadsChartData, setGadsChartData] = useState([]);
  const [activeTab, setActiveTab] = useState('meta_ads');

  useEffect(() => {
    setLoading(true);
    const loadData = () => {
      // Load data based on active tab
      if (activeTab === 'meta_ads') {
        setGadsChartData(metaAdsData);
      } else if (activeTab === 'google_ads') {
        setGadsChartData(googleAdsData);
      }
      setLoading(false);
    };
    loadData();
  }, [activeTab]); // Trigger effect when activeTab changes

  const chartDataList = {
    series: [
      {
        name: 'Total',
        data: isArrayValid(gadsChartData)?.map((ele) => ele?.values ?? '')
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
        },
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      plotOptions: {
        bar: {
          columnWidth: '40px',
          borderRadius: 20,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
          colors: {
            backgroundBarColors: ["#F8F8F8"],
            backgroundBarOpacity: 1,
          }
        },
      },
      grid: {
        show: false,
        padding: { top: 0, bottom: 0, left: -10, right: -10 },
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
        },
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          rotate: 0
        },
        categories: isArrayValid(gadsChartData)?.map((ele) => ele?.keyName),
      },
      fill: {
        opacity: 1,
        type: "gradient",
        gradient: {
          type: "vertical",
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.9,
          colorStops: [
            {
              offset: 0,
              color: "#B7C7FD",
              opacity: 1
            },
            {
              offset: 180,
              color: "#C5B0F4",
              opacity: 1
            },
          ]
        }
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      colors: ['#5BD982', '#FD6257'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '200px',
            },
            plotOptions: {
              bar: {
                columnWidth: '15px',
                colors: {
                  backgroundBarRadius: 7
                }
              },
            },
          },
        }
      ]
    },
  };

  return (
    <div className='card mb-0 meta-googleads-chart'>
      <Tab.Container id="left-tabs-example" defaultActiveKey='meta_ads' className='metaads-tabs' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
        <div className='title-text'>
          <Nav variant="pills" className="disavow-tab-column mb-0">
            <Nav.Item>
              <Nav.Link eventKey="meta_ads">Meta Ads</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="google_ads">Google Ads</Nav.Link>
            </Nav.Item>
          </Nav>
        </div>
        <div className='card-body p-3'>
          <Tab.Content>
            <Tab.Pane eventKey="meta_ads">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                gadsChartData?.length > 0 ?
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='bar' height={285} />
                  </div>
                  :
                  <div className='page-loading'><h6>No results found</h6></div>
              }
            </Tab.Pane>
            <Tab.Pane eventKey="google_ads">
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                gadsChartData?.length > 0 ?
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='bar' height={285} />
                  </div>
                  :
                  <div className='page-loading'><h6>No results found</h6></div>
              }
            </Tab.Pane>
          </Tab.Content>
        </div>
      </Tab.Container>
    </div>
  )
}

export default AdsCharts;
