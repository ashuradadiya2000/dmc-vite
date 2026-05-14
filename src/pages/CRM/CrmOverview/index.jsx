import React, { useState } from 'react'
import PageTopheader from '../../../components/connection-card/top-header';
import { Nav, Tab } from 'react-bootstrap';
import { isArrayValid, safeAtob, textCapitalize } from '../../../helper';
import { CrmSettingsIcon, NotificationIcon } from '../../../components/icons/icons';
import OverViewTab from './component/overview';
import DealsTab from './component/deals';
import LeadsTab from './component/leads';
import ReportsTab from './component/reports';
import AgencyDateRangePicker from '../../AgencyDashboard/datepicker';
import moment from 'moment';

const CrmPage = () => {
  const crm_active_key = localStorage.getItem("crm_active_key");
  const [activeTab, setActiveTab] = useState(crm_active_key ? crm_active_key : 'overview');
  const defultDate = moment().subtract(29, "days");
  const end = moment().subtract(0, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [dateRange, setDateRange] = useState({ value: 'LAST_30_DAYS', label: "Last 30 days" });

  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

  const navItems = [
    { eventKey: "overview", label: "Overview" },
    { eventKey: "leads", label: "Leads" },
    { eventKey: "deals", label: "Deals" },
    // { eventKey: "reports", label: "Reports" },
  ];

  const handleTabChange = (key) => {
    setActiveTab(key)
    localStorage.removeItem("crm_active_key");
  };
  return (
    <div className='crm-overview-page'>
      <PageTopheader
        urlName={project_title}
        projectName={project_name}
        bgColor="#9278E11A"
        pageName={<h5><strong>Customer Relationship Management</strong></h5>}
      />

      <Tab.Container activeKey={activeTab} onSelect={(key) => handleTabChange(key)}>
        <div className='nav-btn-block'>
          <Nav variant="pills" className="plan-inner-block">
            {isArrayValid(navItems)?.map((item, index) => {
              return (
                <Nav.Item key={index}>
                  <Nav.Link eventKey={item?.eventKey}>{textCapitalize(item?.label)}</Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>
          <div className='action-btn-block'>
            <div className="dropdown ms-auto">
              <button className="btn-white dropdown-toggle" type="button" id="notificationDropdown" data-bs-toggle="dropdown" aria-expanded="false"><NotificationIcon />
              </button>
              <div className="dropdown-menu" aria-labelledby="notificationDropdown">
                <div className="dropdown-header">Notification</div>
                <div className="dropdown-body">
                  <div className='content-item'>
                    <h6 className='content-title'>Deal Stagnant Alert</h6>
                    <div className='content-dec'>The deal ‘ABC Pvt Ltd – Website Revamp’ has been in the ‘Prospect’ stage for 10 days. Consider following up to keep the momentum going.</div>
                    <span className='content-time'>Today at 7:41 AM</span>
                  </div>
                  <div className='content-item'>
                    <h6 className='content-title'>Deal Stagnant Alert</h6>
                    <div className='content-dec'>The deal ‘ABC Pvt Ltd – Website Revamp’ has been in the ‘Prospect’ stage for 10 days. Consider following up to keep the momentum going.</div>
                    <span className='content-time'>Today at 7:41 AM</span>
                  </div>
                  <div className='content-item'>
                    <h6 className='content-title'>Deal Stagnant Alert</h6>
                    <div className='content-dec'>The deal ‘ABC Pvt Ltd – Website Revamp’ has been in the ‘Prospect’ stage for 10 days. Consider following up to keep the momentum going.</div>
                    <span className='content-time'>Today at 7:41 AM</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="btn-white"><CrmSettingsIcon /></button>
            <AgencyDateRangePicker
              callback={(start, end, _, periodvalue) => {
                setDateList({ start, end });
                setDateRange(periodvalue);
              }}
            />
            {/* <div className="dropdown ms-auto">
              <button className="btn-white dropdown-toggle" type="button" id="crmsetting" data-bs-toggle="dropdown" aria-expanded="false"><CrmSettingsIcon/>
              </button>
              <ul className="dropdown-menu" aria-labelledby="crmsetting">
                <li className="dropdown-item">Add Competitors</li>
              </ul>
            </div> */}
          </div>
        </div>
        <Tab.Content>
          <Tab.Pane eventKey="overview">
            <OverViewTab />
          </Tab.Pane>
          <Tab.Pane eventKey="leads">
            <LeadsTab />
          </Tab.Pane>
          <Tab.Pane eventKey="deals">
            <DealsTab />
          </Tab.Pane>
          <Tab.Pane eventKey="reports">
            <ReportsTab />
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </div>
  )
}

export default CrmPage