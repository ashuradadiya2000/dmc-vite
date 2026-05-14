import React, { useState } from 'react'
import { TopConnectHeader } from '../../top-header'
import moment from 'moment';
import { pageDetail } from './data';
import FbInsightsDateRangePicker from '../../../../../pages/SocialMedia/instagram/insights/datepicker';
import LikesBox from './components/likesbox';
import LikesChart from './components/likes-chart';
import LocationCharts from './components/location-chart';
import AgeChart from './components/age-chart';
import TopReach from './components/top-reach';
import ContentTypeChart from './components/content-type-chart';
import ReachChart from './components/reach-chart';
import PostReplies from './components/post-replies';
import InsightsTable from './components/insights-table/insights-table';

const InstaInsightsPage = () => {
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "this_month", 'selectCustomDate': false, 'periodName': "This month" });
  const defultDate = moment().startOf('month').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const handleSetStroge = (key) => {
    localStorage.setItem('menu_item', key)
  }
  return (
    <>
      <div className='facebook-insights ins-insights'>
        <TopConnectHeader
          color='#E63CCA'
          bgcolor='90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%'
          titleLogo='Instagram'
          selectAccountList={pageDetail}
          activeTab="instagram"
          handleStroge={handleSetStroge}
          accountName={pageDetail?.name}
          accountLogo={pageDetail?.profile_picture_url}
          accountFollowers={pageDetail?.followers_count}
        />

        <div className='title-list-block facebook-datepicker facebook-insights-datepicker'>
          <FbInsightsDateRangePicker
            callback={(start, end, _, periodvalue, selectCustomDate, periodName) => {
              setSelectChartStatus({ periodvalue, selectCustomDate, periodName });
              setSelectCustomDate({ start, end });
            }}
          />
        </div>
        <LikesBox />
        <LikesChart />
        <div className='row g-3 mb-4'>
          <div className='col-lg-12 col-xxl-8'>
            <LocationCharts />
            <div className='row g-3'>
              <div className='col-xl-12'>
                <TopReach />
              </div>
              <div className='col-xl-6'>
                <ContentTypeChart/>
              </div>
              <div className='col-xl-6'>
                <ReachChart/>
              </div>
            </div>
          </div>
          <div className='col-lg-12 col-xxl-4'>
            <AgeChart/>
            <PostReplies/>
          </div>
        </div>
        <InsightsTable/>
      </div>
    </>
  )
}

export default InstaInsightsPage
