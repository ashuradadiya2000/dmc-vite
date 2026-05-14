import React, { useState } from 'react'
import { pageDetail } from './data'
import FbInsightsDateRangePicker from '../../../../../pages/SocialMedia/facebook/insights/datepicker'
import moment from 'moment'
import LikesBox from './components/likesbox'
import LikesChart from './components/likes-chart'
import LocationCharts from './components/location-chart'
import ImpressionChart from './components/impression-chart'
import WeekChart from './components/week-chart'
import InsightsTable from './components/insights-table/insights-table'
import { TopConnectHeader } from '../../top-header'

const FbInsights = () => {
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false, 'periodName': "Last 7 Days" });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const handleSetStroge = (key) => {
    localStorage.setItem('menu_item', key)
  }
  return (
    <>
      <div className='facebook-insights'>
        <TopConnectHeader
          color='#233DBF'
          bgcolor='#233DBF'
          titleLogo='Facebook'
          selectAccountList={pageDetail}
          handleStroge={handleSetStroge}
          activeTab="facebook"
          accountName={pageDetail?.name}
          accountLogo={pageDetail?.profile_img}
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
        <LocationCharts />
        <div className='row g-4 mb-4'>
          <div className='col-lg-12 col-xxl-8'>
            <WeekChart selectChartStatus={selectChartStatus} />
          </div>
          <div className='col-lg-12 col-xxl-4'>
            <ImpressionChart />
          </div>
        </div>
        <InsightsTable />
      </div>
    </>
  )
}

export default FbInsights
