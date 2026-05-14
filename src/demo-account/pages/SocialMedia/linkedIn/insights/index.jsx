import React, { useState } from 'react'
import { TopConnectHeader } from '../../top-header'
import LinkedInDateRangePicker from '../../../../../pages/SocialMedia/linkedIn/insights/datepicker';
import moment from 'moment';
import { companyDetail } from './data';
import LikesBox from './components/likesbox';
import LikesChart from './components/likes-chart';
import LocationCharts from './components/location-chart';
import DeviceCharts from './components/device-chart';
import MetricsCharts from './components/visitor-metrics-chart';
import InsightsTable from './components/insights-table/insights-table';

const LinkedInInsightsPage = () => {
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(30, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const handleSetStroge = (key) => {
    localStorage.setItem('menu_item', key)
  }
  return (
    <>
      <div className='facebook-insights'>
        <TopConnectHeader
          color='#007BB6'
          bgcolor='#007BB6'
          titleLogo={<>Linked<img src={require('../../../../../assets/images/social-media-icons/linkedine-white.png')} className='ms-1' alt="" /></>}
          selectAccountList={companyDetail}
          handleStroge={handleSetStroge}
          activeTab="linkedin"
          accountName={companyDetail?.name}
          accountLogo={companyDetail?.logo}
          accountFollowers={companyDetail?.followers}
        />
        <div className='title-list-block facebook-datepicker facebook-insights-datepicker'>
          <LinkedInDateRangePicker
            callback={(start, end,) => {
              setSelectCustomDate({ start, end });
            }}
          />
        </div>
        <LikesBox />
        <LikesChart />
        <div className='row g-4 mb-4'>
          <div className='col-md-6'>
            <LocationCharts />
          </div>
          <div className='col-md-6'>
            <DeviceCharts />
          </div>
          <div className='col-12'>
            <MetricsCharts/>
          </div>
        </div>
        <InsightsTable/>
      </div>
    </>
  )
}

export default LinkedInInsightsPage
