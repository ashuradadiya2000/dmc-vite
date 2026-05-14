import React, { useState } from 'react'
import AgencyDateRangePicker from './datepicker';
import moment from 'moment';
import { AgencyDashboardIcons } from '../../../components/icons/icons';
import ProjectOverview from './components/project-overview';
import UserIncomeCard from './components/user-incomecard';
import TeamCard from './components/team-card';
import ProjectSliderCard from './components/project-slider';
import MainTable from './components/main-table';
import ProjectChartPage from './components/project-chart-page';
import TopPerformers from './components/top-performers';

const AgencyDashboardPage = () => {
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });

  return (
    <div className='agency-dashboard-wrapper'>
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'><AgencyDashboardIcons />Agency Dashboard</h5>
        <button className='btn btn-sm btn-primary ms-auto'>Activity Log</button>
        <div>
          <AgencyDateRangePicker
            callback={(start, end, _, periodvalue) => {
              setDateList({ start, end });
            }}
          />
        </div>
      </div>
      <div className='row agency-cards g-3 mb-3'>
        <div className='col-lg-3'>
          <ProjectOverview />
        </div>
        <div className='col-lg-9'>
          <div className='row g-3'>
            <UserIncomeCard />
            <div className='col-lg-7'>
              <TeamCard />
            </div>
            <div className='col-lg-5'>
              <ProjectSliderCard />
            </div>
          </div>
        </div>
      </div>
      <ProjectChartPage/>
      <MainTable/>
    </div>
  )
}

export default AgencyDashboardPage
