import React, {  useState } from 'react'
import PageTopheader from '../../../components/connection-card/top-header'
import Mainbanner from './banner';
import HealthScore from './health-score';
import BacklinksChart from './backlinks-chart';
import AdsCharts from './ads-chart';
import KeywordRanking from './ranking-chart';
import SocialMedia from './social-media';
import AnalyticsTable from './analytics-table';
import AnalyticsMetrics from './analytics-metrics';
import GSearchConsole from './search-console';
import ClientDatePicker from './datepicker';
import moment from 'moment';
import { safeAtob } from '../../../helper';

const ClientDashboardDemo = () => {
  const project_title = safeAtob(localStorage.getItem('project_title'));
  const project_name = atob(localStorage.getItem('project_name'));
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  
  return (
    <div className='analytics-card'>
      <PageTopheader
        urlName={project_title}
        projectName={project_name}
        bgColor="90deg, #16217A 0%, #CC415E 100%"
        pageName={<h5><strong>Welcome Back!</strong></h5>}
        calendarComponent={
          <ClientDatePicker
            callback={(start, end, _, periodvalue) => {
              setDateList({ start, end });
            }}
          />
        }
      />
      <div className='row g-4'>
        <div className='col-xl-9'>
          <Mainbanner />
        </div>
        <div className='col-xl-3'>
          <HealthScore/>
        </div>
        <div className='col-xl-8'>
          <BacklinksChart/>
        </div>
        <div className='col-xl-4'>
          <AdsCharts/>
        </div>
        <div className='col-12'>
          <KeywordRanking />
        </div>
        <div className='col-12'>
          <SocialMedia/>
        </div>
        <div className='col-12'>
          <AnalyticsMetrics/>
        </div>
        <div className='col-12'>
          <AnalyticsTable />
        </div>
        <div className='col-12'>
          <GSearchConsole/>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboardDemo
