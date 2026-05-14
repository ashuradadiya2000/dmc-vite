import React, { useEffect, useState } from 'react'
import CustomTable from '../../../components/table';
import CustomProgressBar from '../../../components/custom-progressbar';
import TablePagination from '../../../components/table/table-pagination';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getWpProgressColor } from '../../../helper';
import { useNavigate } from 'react-router-dom';
import WpServicesPage from './wp_services';

const ServicesPage = () => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(false);


  const PlanName = {
    project: 'Projects',
    team: "Team members",
    keywordRange: "Keywords",
    backlink: "Backlinks per Month",
    websiteAudit: "Website Audit Pages per Month",
    fbInsight: "Facebook",
    instagram: "Instagram",
    linkedIn: "LinkedIn",
    planner: "Social Media Planner",
    googleAds: "Google Ads",
    fbAds: "Facebook Ads",
  };

  const columns = [
    {
      dataField: 'keyName',
      text: 'UNIT TYPE',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '60%' };
      },
      formatter: (_, item) => {
        const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit)) * 100;
        const TotalValue = Math.min(progressValue, 100);
        const color = getWpProgressColor(TotalValue);
        return (
          <div className='services-name'>
            {item?.keyName ? <span>{PlanName[item?.keyName]}</span> : '-'}
            <div className='progress custom-progress-bar' style={{ '--color': color }}>
              <CustomProgressBar progress={Math.round(TotalValue)} hoverTooltip={true} />
            </div>
          </div>
        )
      },
    },
    {
      dataField: 'limit',
      text: 'AVAILABILITY',
      classes: 'text-end',
      headerClasses: 'text-end',
      formatter: (_, item) => {
        return (
          <><span>{item?.reach ?? 0}/{item?.limit ?? 0}</span></>
        )
      },
    },
    {
      dataField: 'payment_plan',
      text: 'AVAIL MORE',
      classes: 'text-center',
      headerClasses: 'text-center',
      headerStyle: () => {
        return { width: '25%' };
      },
      formatter: (_, item) => {
        const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit)) * 100;
        const TotalValue = Math.min(progressValue, 100);
        return (
          <button className={`btn btn-gray left-right-hover ${TotalValue === 100 ? 'is_upgrade' : ''}`} onClick={() => navigate('/subscription-plan')}><span>Upgrade Now</span></button>
        )
      },
    },
  ];

  const tableId = 'services';
  const { pagination } = TablePagination(servicesList, tableId, 10);
  
  return (
    <>
      {servicesList?.seoList?.length > 0 && <><div className='services-top-banner digital-banner mb-3'>
        <h3 className='mb-0'>{loading ? <Spinner animation="grow" size="sm" variant="secondary" /> : <>My SEO Plan : {planName?.seo?.name}</>}</h3>
      </div>
        <div className="card-table-block gtable services-table mb-4">
          <CustomTable
            bootstrap4
            keyField="id"
            data={servicesList?.seoList || []}
            columns={columns}
            loading={loading}
          />
        </div></>}
      {servicesList?.socialList?.length > 0 && <>
        <div className='services-top-banner digital-banner mb-3'>
          <h3 className='mb-0'>{loading ? <Spinner animation="grow" size="sm" variant="secondary" /> : <>My Social Ads Plan : {planName?.social?.name}</>}</h3>
        </div>
        <div className="card-table-block gtable services-table mb-4">
          <CustomTable
            bootstrap4
            keyField="id"
            data={servicesList?.socialList || []}
            // data={servicesList || []}
            columns={columns}
            loading={loading}
          />
        </div>
      </>}
      <WpServicesPage />
    </>
  )
}

export default ServicesPage