import React, {  useState } from 'react';
import CampaignsTable from './components/campaigns-table';
import CampaignsChartData from './components/campaigns-chart';
import OverViewData from './components/overview-chart';
import PlatFormChartData from './components/platform-chart';
import EngagementTable from './components/engagement-table';

const FacebookMetaTab = () => {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <OverViewData/>
      <div className='row g-3 mb-3'>
        <div className='col-xl-6'>
          <div className='mb-3 card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>Platform Demographics</h6>
            </div>
            <div className='card-body p-3'>
              <PlatFormChartData />
            </div>
          </div>
        </div>
        <div className='col-xl-6'>
          <div className='mb-0 card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>CAMPAIGN OVERVIEW</h6>
            </div>
            <div className='card-body p-3'>
              <CampaignsChartData/>
            </div>
          </div>
        </div>
      </div>
      <div className='scroll-block mb-4'>
        <EngagementTable/>
      </div>
      <div className='scroll-block' id='summary'>
        <CampaignsTable
          loading={loading}
        />
      </div>
    </>
  )
}

export default FacebookMetaTab


