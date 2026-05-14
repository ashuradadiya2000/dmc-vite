import { useEffect, useState } from 'react'
import CustomTable from '../../../components/table';
import CustomProgressBar from '../../../components/custom-progressbar';
import { ServicesAvailability } from '../../../services/subscription';
import { errorToast, formatMoney, getWpProgressColor, isArrayValid, LoadingMessage, PlanFeatureslist, transformObjectToArray } from '../../../helper';
import { useNavigate } from 'react-router-dom';
import WpServicesPage from './wp_services';
import { DigitalMarketingIcons, SEOPlanIcons } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import usePermission from '../../../helper/usePermission';

const ServicesPage = () => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { hasPermissions } = usePermission(userPermissions);
  const [freePlan, setFreePlan] = useState("");

  useEffect(() => {
    if (userPermissions?.includes('plan')) {
      GetServicesList();
    }
    const userSubDetails = isArrayValid(userInfo?.user_sub_details)?.map(item => {
      const subscription = JSON.parse(item?.subscription_json);
      return {
        is_free: subscription?.is_free,
        ...item
      };
    });
    const currentPlanItem = userSubDetails?.find(item => item?.is_active === 1 && item?.is_free === 1);
    setFreePlan(currentPlanItem);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPermissions])

  const GetServicesList = async () => {
    try {
      setLoading(true);
      var { data, status } = await ServicesAvailability();
      if (status == 200) {
        setPlanName(data?.data);
        const seoListData = transformObjectToArray(data?.data?.seo?.services);
        const socialListData = transformObjectToArray(data?.data?.social?.services);
        const digitalListData = transformObjectToArray(data?.data?.digital?.services);
        const seoList = isArrayValid(seoListData)?.map((item) => ({
          ...item,
          default_name: 'seo'
        }));
        const socialList = isArrayValid(socialListData)?.map((item) => ({
          ...item,
          default_name: 'social_and_ads'
        }));
        const digitalList = isArrayValid(digitalListData)?.map((item) => ({
          ...item,
          default_name: 'digital'
        }));
        setServicesList({ seoList, socialList, digitalList });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const handleNavigate = (item) => {
    if (freePlan?.is_free === 1) {
      localStorage.setItem('sub_cat_id', 'special_plans');
    } else if (item?.default_name) {
      localStorage.setItem('sub_cat_id', item?.default_name);
    }
    navigate('/subscription-plan');
  }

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
        const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit?.toString()?.replaceAll(",", ""))) * 100;
        const TotalValue = Math.min(progressValue, 100);
        const color = getWpProgressColor(TotalValue);
        return (
          <div className='services-name'>
            {item?.keyName ? <span>{PlanFeatureslist[item?.keyName]}</span> : '-'}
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
          <><span>{formatMoney(item?.reach) ?? 0}/{formatMoney(item?.limit?.toString()?.replaceAll(",", "")) ?? 0}</span></>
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
        const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit?.toString()?.replaceAll(",", ""))) * 100;
        const TotalValue = Math.min(progressValue, 100);
        return (
          <button className={`btn btn-gray left-right-hover ${TotalValue === 100 ? 'is_upgrade' : ''}`} onClick={() => handleNavigate(item)}><span>Upgrade Now</span></button>
        )
      },
    },
  ];

  return (
    <>
      {userPermissions?.includes('plan') && <>
        {loading ? <LoadingMessage className="page-loading" /> : <>
          {servicesList?.seoList?.length > 0 && <><div className='services-top-banner seo-banner mb-3'>
            <h3 className='mb-0'><SEOPlanIcons />My SEO Plan : {planName?.seo?.name}</h3>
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
            <div className='services-top-banner social-ads-banner mb-3'>
              <h3 className='mb-0'><DigitalMarketingIcons /> My Social Ads Plan : {planName?.social?.name}</h3>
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
          {servicesList?.digitalList?.length > 0 && <>
            <div className='services-top-banner digital-banner mb-3'>
              <h3 className='mb-0'><DigitalMarketingIcons /> My Digital Plan : {planName?.digital?.name}</h3>
            </div>
            <div className="card-table-block gtable services-table mb-4">
              <CustomTable
                bootstrap4
                keyField="id"
                data={servicesList?.digitalList || []}
                columns={columns}
                loading={loading}
              />
            </div>
          </>}
        </>}
      </>}
      {/* {hasPermissions(['wp_billing']) && <WpServicesPage />} */}
    </>
  )
}

export default ServicesPage