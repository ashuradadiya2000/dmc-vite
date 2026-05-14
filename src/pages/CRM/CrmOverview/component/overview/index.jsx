import React from 'react'
import RevenueChart from './revenue-chart'
import DealFunnelChart from './deal-funnel-chart'
import OverviewCalendar from './overview-calendar'

const OverViewTab = () => {
  return (
    <div className='overview-tab-section'>
      <div className='row g-4'>
        <div className='col-xl-7'>
          <div className='row g-4'>
            <div className='col-md-6'>
              <div className='monthly-revenue-card'>
                <div className='top-content'>
                  <h5>Monthly Revenue</h5>
                  <h4>$47,893.00 <span>+7.56%</span></h4>
                  <span className='last-month-data'>Last month - $32,283.00</span>
                </div>
                <div className='dex-text'>Sales up to <strong>26%</strong> compared to last month</div>
              </div>
            </div>
            <div className='col-md-6'>
              <div className='overview-views-card'>
                <div className='card-item'>
                  <h6>Total Leads</h6>
                  <h4>348</h4>
                </div>
                <div className='card-item'>
                  <h6>Closed (won)</h6>
                  <h4>78</h4>
                </div>
                <div className='card-item'>
                  <h6>Total Revenue</h6>
                  <h4>$12,928</h4>
                </div>
                <div className='card-item'>
                  <h6>Conversion Rate</h6>
                  <h4>4.8%</h4>
                </div>
              </div>
            </div>
            <div className='col-12'>
              <div className='card'>
                <RevenueChart />
              </div>
            </div>
          </div>
        </div>
        <div className='col-xl-5'>
          <div className='card mb-4'>
            <OverviewCalendar />
          </div>
          <div className='card'>
            <DealFunnelChart />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OverViewTab