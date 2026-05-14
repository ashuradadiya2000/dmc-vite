import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ServicesAvailability } from '../../services/subscription';
import { errorToast, formatMoney, getWpProgressColor, isArrayValid, LoadingMessage, PlanFeatureslist, transformObjectToArray } from '../../helper';
import CustomProgressBar from '../custom-progressbar';

const PlanServicesPage = ({ setPlanLimit, handleRemoveStroge }) => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const location = useLocation();
  const search = new URLSearchParams(location.search);

  useEffect(() => {
    if (search.get('checkplanservices') === '1' && userPermissions?.includes('plan')) {
      setTimeout(() => {
        GetServicesList();
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, userPermissions]);

  useEffect(() => {
    if (userPermissions?.includes('plan')) {
      GetServicesList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPermissions])

  const getMaxLimitData = (list) => {
    return list.reduce((acc, curr) => {
      if (!acc[curr.keyName]) {
        acc[curr.keyName] = curr;
      } else {
        if (parseInt(curr.limit, 10) > parseInt(acc[curr.keyName].limit, 10)) {
          acc[curr.keyName] = curr;
        }
      }
      return acc;
    }, {});
  };
  const GetServicesList = async () => {
    try {
      setLoading(true);
      var { data, status } = await ServicesAvailability();
      if (status == 200) {
        setPlanName(data?.data);
        if (data?.data?.seo) {
          localStorage.setItem('keyword_range_limit', data?.data?.seo?.services?.keywordRange?.limit)
        } else if (data?.data?.digital) {
          localStorage.setItem('keyword_range_limit', data?.data?.digital?.services?.keywordRange?.limit)
        }
        const seoListData = transformObjectToArray(data?.data?.seo?.services);
        const socialListData = transformObjectToArray(data?.data?.social?.services);
        const digitalListData = transformObjectToArray(data?.data?.digital?.services);
        const seoList = isArrayValid(seoListData)?.map((item) => ({
          ...item,
          id: 1
        }));
        const socialList = isArrayValid(socialListData)?.map((item) => ({
          ...item,
          id: 2
        }));
        const digitalList = isArrayValid(digitalListData)?.map((item) => ({
          ...item,
          id: 3
        }));
        const dataList = [...seoList, ...socialList, ...digitalList]
        const maxLimitData = Object.values(getMaxLimitData(dataList));
        setServicesList(maxLimitData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };
  const calculateTotalValue = (item) => {
    const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit?.toString()?.replaceAll(",", ""))) * 100;
    return Math.min(progressValue, 100);
  };

  const updatedData = servicesList && isArrayValid(servicesList)?.map(item => {
    const totalValue = calculateTotalValue(item);
    return { ...item, TotalValue: totalValue ? Math.round(totalValue) : 0 };
  });
  useEffect(() => {
    if (updatedData?.length > 0) {
      const filteredItems = updatedData?.filter(item => item?.TotalValue == 100);
      const statusLimit = filteredItems?.length > 0 ? true : false
      setPlanLimit(statusLimit);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatedData]);

  const handleUpgradeNow = () => {
    handleRemoveStroge();
    navigate('/subscription-plan')
  }

  return (
    <>
      <div className='plan-limit-block'>
        <div className='plan-limit-header'>MY PLAN :  {[planName?.seo?.name, planName?.social?.name, planName?.digital?.name].filter(Boolean).join(', ')}</div>
        <div className='plan-limit-body'>
          {loading ? <LoadingMessage className="page-loading" /> : <>
            {isArrayValid(servicesList)?.map((item, i) => {
              const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit?.toString()?.replaceAll(",", ""))) * 100;
              const TotalValue = Math.min(progressValue, 100);
              const color = getWpProgressColor(TotalValue);
              return (
                <div className="plan-item-list" key={i}>
                  <div className='plan-name-limit'>
                    <span className='plan-name'>{PlanFeatureslist[item?.keyName]}</span>
                    <span className='plan-limit'>{formatMoney(item?.reach) ?? 0}/{formatMoney(item?.limit?.toString()?.replaceAll(",", "")) ?? 0}</span>
                  </div>
                  <div className={`progress custom-progress-bar ${TotalValue > 90 ? 'limit-over' : ''}`} style={{ '--color': color }}>
                    <CustomProgressBar progress={TotalValue ? Math.round(TotalValue) : 0} hoverTooltip={true} />
                  </div>
                </div>
              );
            })}
          </>}
        </div>
        <div className='plan-limit-footer'>
          <button className='btn btn-primary btn-sm' onClick={() => navigate('/payment?key=services')}><i>$</i> Plans and Pricing</button>
          <button className='btn btn-primary btn-sm' onClick={handleUpgradeNow}><i className="ri-flashlight-fill"></i> Upgrade Now</button>
        </div>
      </div>
    </>
  )
}

export default PlanServicesPage