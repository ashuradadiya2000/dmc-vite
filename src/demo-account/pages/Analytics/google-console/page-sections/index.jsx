import React from 'react'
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
import { Tab, Tabs } from 'react-bootstrap'
import DatesList from './dates-table'

const TrafficSections = () => {

  return (
    <>
      <MetricsData />
      <MetricsChart />
      <div className='table-list-tabs'>
        <Tabs defaultActiveKey="queries" className="nav-tabs-custom-2">
          <Tab eventKey="queries" title="Queries">
            <div className='card-body p-3'>
              <TopQueriesList />
            </div>
          </Tab>
          <Tab eventKey="pages" title="Pages">
            <div className='card-body p-3'>
              <TopLandingList />
            </div>
          </Tab>
          <Tab eventKey="country" title="Countries">
            <div className='card-body p-3'>
              <TopCountryList />
            </div>
          </Tab>
          <Tab eventKey="devices" title="Devices">
            <div className='card-body p-3'>
              <TopDevicesList />
            </div>
          </Tab>
          <Tab eventKey="dates" title="Dates">
            <div className='card-body p-3'>
              <DatesList />
            </div>
          </Tab>
        </Tabs>
      </div>
      <div className='scroll-block' id='devices'>
        <div className='row g-4 g-lg-5'>
          <div className='col-lg-6'>
            <ClickChart />
          </div>
          <div className='col-lg-6'>
            <ImpressionsChart />
          </div>
          <div className='col-lg-6'>
            <CtrChart />
          </div>
          <div className='col-lg-6'>
            <AvgPositionChart />
          </div>
        </div>
      </div>
    </>
  )
}

export default TrafficSections
