import React, { useState } from 'react';
import TrafficSections from './page-sections';
import moment from 'moment';
import GoogleSearchDatePicker from './datepicker';
import { GSCIcons } from '../../../../components/icons/icons';
import PageTopheader from '../../../../components/connection-card/top-header';
import { handleScrollSection } from '../../../../helper';

const GoogleConsolePage = () => {
  const todays = new Date();
  todays.setDate(todays.getDate() - 3);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(3, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(addPastDate)).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const project_id = atob(localStorage.getItem('table_name'));
  const project_name = atob(localStorage.getItem('project_name'));

  return (
    <>
      <div className='connections-main-block'>
        <>
          <ul className='link-tab mb-4'>
            <li><span onClick={() => handleScrollSection('metrics')}>Metrics</span></li>
            <li><span onClick={() => handleScrollSection('devices')}>Devices</span></li>
          </ul>
          <PageTopheader
            urlName={'Demo Interiors'}
            projectName={project_name}
            bgColor="53.9deg, #0A3956 3.53%, #41639C 85.29%"
            pageName={<h5><strong>Google</strong> Search Console</h5>}
            iconName={<GSCIcons />}
            calendarComponent={
              <GoogleSearchDatePicker
                gsearchConsole={true}
                callback={(start, end, _, periodvalue) => {
                  setDateList({ start, end });
                }}
              />
            }
          />
          <TrafficSections/>
        </>
      </div>
    </>
  )
}

export default GoogleConsolePage
