import React, { useState } from 'react';
import TrafficSections from './page-sections';
import moment from 'moment';
import MetricsData from './page-sections/metrics';
import AnalyticsDateRangePicker from './datepicker';
import { GoogleAnalyticsIcon } from '../../../../components/icons/icons';
import PageTopheader from '../../../../components/connection-card/top-header';
import { handleScrollSection } from '../../../../helper';

const AnalyticsPage = () => {
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const project_name = atob(localStorage.getItem('project_name'));

  return (
    <>
      <div className='connections-main-block'>
        <div className='title-list-block mb-4'>
          <ul className='link-tab'>
            <li><span onClick={() => handleScrollSection('channel')}>Channel Group</span></li>
            <li><span onClick={() => handleScrollSection('conversion')}>Conversion</span></li>
            <li><span onClick={() => handleScrollSection('country')}>Country</span></li>
            <li><span onClick={() => handleScrollSection('landing')}>Top Landing</span></li>
            <li><span onClick={() => handleScrollSection('session')}>Session Source</span></li>
            <li><span onClick={() => handleScrollSection('campaigns')}>Campaigns</span></li>
          </ul>
        </div>
        <PageTopheader
          urlName={'Demo Interiors'}
          projectName={project_name}
          bgColor="90deg, #FF7400 -4.3%, #FF7700 45.02%, #FFC800 99.1%"
          pageName={<h5><strong>Google</strong> Analytics</h5>}
          iconName={<GoogleAnalyticsIcon />}
          calendarComponent={
            <AnalyticsDateRangePicker
              callback={(start, end, _, periodvalue) => {
                setDateList({ start, end });
              }}
            />
          }
        />
        <MetricsData />
        <TrafficSections />
      </div>
    </>
  )
}

export default AnalyticsPage
