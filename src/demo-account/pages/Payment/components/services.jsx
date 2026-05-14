import { useEffect, useState } from 'react'
import CustomTable from '../../../../components/table';
import CustomProgressBar from '../../../../components/custom-progressbar';
import { toast } from 'react-toastify';
import { getWpProgressColor, LoadingMessage, transformObjectToArray } from '../../../../helper';
import { useNavigate } from 'react-router-dom';
import WpServicesPage from './wp_services';

const ServicesPage = () => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GetServicesList();
  }, []);

  const PlanName = {
    project: 'Projects',
    team: "Team members",
    keywordRange: "Keywords",
    backlink: "Backlinks per Month",
    websiteAudit: "Website Audit Pages per Month",
    fbInsight: "Facebook",
    instagram: "Instagram",
    linkedIn: "LinkedIn",
    youtube: "Youtube",
    planner: "Social Media Planner",
    googleAds: "Google Ads",
    fbAds: "Facebook Ads",
  };

  const staticData = {
    seo: {
      name: "SEO Basic Plan",
      services: {
        project: { keyName: 'project', reach: 16, limit: 50 },
        team: { keyName: 'team', reach: 1, limit: 10 },
        keywordRange: { keyName: 'keywordRange', reach: 105, limit: 10000 },
        backlink: { keyName: 'backlink', reach: 0, limit: 60000 },
        websiteAudit: { keyName: 'websiteAudit', reach: 0, limit: 15000 },
      },
    },
    social: {
      name: "Social Basic Plan",
      services: {
        project: { keyName: 'project', reach: 9, limit: 50 },
        team: { keyName: 'team', reach: 1, limit: 20 },
        fbInsight: { keyName: 'fbInsight', reach: 2, limit: 50 },
        instagram: { keyName: 'instagram', reach: 6, limit: 50 },
        linkedIn: { keyName: 'linkedIn', reach: 3, limit: 50 },
        youtube: { keyName: 'youtube', reach: 0, limit: 0 },
        planner: { keyName: 'planner', reach: 0, limit: 10000 },
        googleAds: { keyName: 'googleAds', reach: 4, limit: 50 },
        fbAds: { keyName: 'fbAds', reach: 1, limit: 50 },
      },
    },
  };

  const GetServicesList = () => {
    setLoading(true);
    try {
      setPlanName(staticData);
      const seoList = transformObjectToArray(staticData?.seo?.services);
      const socialList = transformObjectToArray(staticData?.social?.services);
      setServicesList({ seoList, socialList });
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      toast.error("Error fetching data.");
    }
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

  return (
    <>
      {loading ? <LoadingMessage className="page-loading" /> : <>
        {servicesList?.seoList?.length > 0 && <>
          <div className='services-top-banner digital-banner mb-3'>
            <h3 className='mb-0'>My SEO Plan : {planName?.seo?.name}</h3>
          </div>
          <div className="card-table-block gtable services-table mb-4">
            <CustomTable
              bootstrap4
              keyField="id"
              data={servicesList?.seoList || []}
              columns={columns}
              loading={loading}
            />
          </div>
        </>}
        {servicesList?.socialList?.length > 0 && <>
          <div className='services-top-banner digital-banner mb-3'>
            <h3 className='mb-0'>My Social Ads Plan : {planName?.social?.name}</h3>
          </div>
          <div className="card-table-block gtable services-table mb-4">
            <CustomTable
              bootstrap4
              keyField="id"
              data={servicesList?.socialList || []}
              columns={columns}
              loading={loading}
            />
          </div>
        </>}
      </>}
      <WpServicesPage />
    </>
  )
}

export default ServicesPage;
