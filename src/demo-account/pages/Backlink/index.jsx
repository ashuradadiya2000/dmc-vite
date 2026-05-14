import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BacklinkIcons } from '../../../components/icons/icons';
import PageTopheader from '../../../components/connection-card/top-header';
import { isArrayValid } from '../../../helper';
import DashboardPage from './components/dashboard';
import DetailsPage from './components/details';

const BacklinkPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('dashboard');
  const [compareItem, setCompareItem] = useState('');
  const mainTabItems = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'details', label: 'Details' },
  ];
  return (
    <>
      <div className='connections-wrapper backlink-wrapper'>
        {status === "dashboard" && <PageTopheader
          urlName="Demo Interiors"
          projectName="https://www.demo.com"
          bgColor="90deg, #2D023D 0%, #2D023D 30%, #2d023d75 100%"
          pageName={<h5><strong>Backlink</strong></h5>}
          iconName={<BacklinkIcons fill="#ffffff" />}
        />}
        {status !== "dashboard" && <ul className="breadcrumb mb-3">
          <li><Link to={window.location.href}>Backlink</Link></li>
          <li className='text-capitalize'>{status?.replaceAll('_', ' ')}</li>
        </ul>}
        <div className='link-tab-block'>
          <ul className='link-tab-list'>
            {isArrayValid(mainTabItems)?.map(item => (
              <li key={item?.key} className={status === item?.key ? 'active' : ''}
                onClick={() => {
                  setStatus(item?.key);
                  localStorage.setItem('backlink_tab', 'backlinks');
                  ['anchor_text', 'domain_trust', 'domain_zone','dofollow_nofollow']?.forEach(key => localStorage.removeItem(key));
                  if (item?.key === 'details') {
                    navigate(`/demo/project/${id}/backlink?mode=${'backlinks'}`)
                  }
                }}
              >
                {item?.label}
              </li>
            ))}
          </ul>
        </div>
        {status === "dashboard" && <DashboardPage setStatus={setStatus} setCompareItem={setCompareItem} compareItem={compareItem}/>}
          {status === "details" && <DetailsPage compareItem={compareItem} />}
      </div>
    </>
  )
}

export default BacklinkPage