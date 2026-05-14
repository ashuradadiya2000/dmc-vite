import React, { useState } from 'react'
import TopCountryList from './country-table'
import TopQueriesList from './query-table'
import TopLandingList from './landing-table'
import TopDevicesList from './devices-table'
import ClickChart from './components/Charts/click-chart'
import ImpressionsChart from './components/Charts/impressions-chart'
import CtrChart from './components/Charts/ctr-chart'
import AvgPositionChart from './components/Charts/avgposition-chart'
import MetricsChart from './components/Charts/metrics-chart'
import MetricsData from './metrics'
import { Nav, Tab, Tabs } from 'react-bootstrap'
import DatesList from './dates-table'
import { isArrayValid } from '../../../../helper'
import OverviewTab from './components/overview'
import PerformanceMonitoringTab from './components/performance-monitoring'
import CoreWebVitalsTab from './components/core-veb-vitals'
import WellnessTab from './components/website-wellness'

const TrafficSections = ({ allDataList, loading }) => {
  const [activeTab, setActiveTab] = useState(0);

  const mainTabItems = [
    { key: 0, label: 'Overview' },
    { key: 1, label: 'Performance Monitoring' },
    { key: 2, label: 'Core Web Vitals' },
    { key: 3, label: 'Website Wellness' },
  ];
  return (
    <div className="gsc-tab-wrapper">
      <Tab.Container defaultActiveKey={0} activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
        <div className='link-tab-block'>
          <Nav variant="pills" className='link-tab-list'>
            {isArrayValid(mainTabItems)?.map((item, index) => (
              <Nav.Item key={index}>
                <Nav.Link eventKey={index}>{item?.label}</Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </div>
        <Tab.Content>
          <Tab.Pane eventKey="0">
            <OverviewTab
              allDataList={allDataList?.dateMetrics}
              loading={loading}
            />
          </Tab.Pane>
          <Tab.Pane eventKey="1">
            <PerformanceMonitoringTab
              data={allDataList}
              loading={loading}
            />
          </Tab.Pane>
          <Tab.Pane eventKey="2">
            <CoreWebVitalsTab/>
          </Tab.Pane>
          <Tab.Pane eventKey="3">
            <WellnessTab/>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>

      <MetricsData
        data={allDataList?.dateMetrics}
        loading={loading}
      />
      <MetricsChart
        allDataList={allDataList}
        loading={loading}
      />
      <div className='table-list-tabs'>
        <Tabs defaultActiveKey="queries" className="nav-tabs-custom-2">
          <Tab eventKey="queries" title="Queries">
            <div className='card-body p-3'>
              <TopQueriesList
                data={allDataList?.topQueries}
                loading={loading}
              />
            </div>
          </Tab>
          <Tab eventKey="pages" title="Pages">
            <div className='card-body p-3'>
              <TopLandingList
                data={allDataList?.topPages}
                loading={loading}
              />
            </div>
          </Tab>
          <Tab eventKey="country" title="Countries">
            <div className='card-body p-3'>
              <TopCountryList
                data={allDataList?.topCountries}
                loading={loading}
              />
            </div>
          </Tab>
          <Tab eventKey="devices" title="Devices">
            <div className='card-body p-3'>
              <TopDevicesList
                data={allDataList?.deviceData}
                loading={loading}
              />
            </div>
          </Tab>
          <Tab eventKey="dates" title="Dates">
            <div className='card-body p-3'>
              <DatesList
                data={allDataList?.dateMetrics?.currentGSCData}
                loading={loading}
              />
            </div>
          </Tab>
        </Tabs>
      </div>

      <div className='scroll-block' id='devices'>
        <div className='row g-4 g-lg-5'>
          <div className='col-lg-6'>
            <ClickChart
              allDataList={allDataList?.deviceData}
              loading={loading}
            />
          </div>
          <div className='col-lg-6'>
            <ImpressionsChart
              allDataList={allDataList?.deviceData}
              loading={loading}
            />
          </div>
          <div className='col-lg-6'>
            <CtrChart
              allDataList={allDataList?.deviceData}
              loading={loading}
            />
          </div>
          <div className='col-lg-6'>
            <AvgPositionChart
              allDataList={allDataList?.deviceData}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrafficSections
