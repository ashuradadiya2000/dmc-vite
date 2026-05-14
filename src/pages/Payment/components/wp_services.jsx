import { useEffect, useState } from 'react'
import CustomTable from '../../../components/table';
import CustomProgressBar from '../../../components/custom-progressbar';
import { useNavigate } from 'react-router-dom';
import { errorToast, getWpProgressColor, LoadingMessage } from '../../../helper';
import { WhatsappDarkIcons } from '../../../components/icons/icons';
import { GetEnterpriseBalance } from '../../../services/wp-subscription';
import { useSelector } from 'react-redux';
import { CheckWpUser } from '../../../services/user';
import usePermission from '../../../helper/usePermission';

const WpServicesPage = () => {
  const navigate = useNavigate();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const hasRequiredPermissions = hasPermissions(["wp_ai_chatbot", "wp_billing"]);
    if (hasRequiredPermissions && !['super_admin', 'executive', 'others', 'client'].includes(role)) {
      // GetWpUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPermissions]);

  const GetWpUser = async () => {
    try {
      const { data, status } = await CheckWpUser();
      if (status === 200) {
        localStorage.setItem('wp_user_limit', data?.data);
        if (data?.data === true) {
          GetWpServicesList();
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const GetWpServicesList = async () => {
    try {
      setLoading(true);
      var { data, status } = await GetEnterpriseBalance();
      if (status == 200) {
        const dataList = [{
          'total_msg': data?.data?.totalAccBalance,
          'total_reachedmsg': data?.data?.reach,
        }]
        setPlanName(data?.data?.name)
        setServicesList(dataList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const handleNavigate = async () => {
    localStorage.setItem('project_message_over', true);
    navigate('/chatbot-ai?mode=show_wp_api');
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
        const progressValue = (item?.total_reachedmsg === 0 && item?.total_msg === 0 || item?.total_msg === 0) ? 0 : (parseInt(item?.total_reachedmsg) / parseInt(item?.total_msg)) * 100;
        const TotalValue = Math.min(progressValue, 100);
        const color = getWpProgressColor(TotalValue);
        return (
          <div className='services-name'>
            <span>Message Plan</span>
            <div className='progress custom-progress-bar' style={{ '--color': color }}>
              <CustomProgressBar progress={Math.round(TotalValue)} hoverTooltip={true} />
            </div>
          </div>
        )
      },
    },
    {
      dataField: 'total_reachedmsg',
      text: 'AVAILABILITY',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <><span>{item?.total_reachedmsg ?? 0}/{item?.total_msg ?? 0}</span></>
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
        const progressValue = (item?.total_reachedmsg === 0 && item?.total_msg === 0 || item?.total_msg === 0) ? 0 : (parseInt(item?.total_reachedmsg) / parseInt(item?.total_msg)) * 100;
        const TotalValue = Math.min(progressValue, 100);
        return (
          <span className={`btn btn-gray left-right-hover ${TotalValue === 100 ? 'is_upgrade' : ''}`} onClick={handleNavigate}><span>Upgrade Now</span></span>
        )
      },
    },
  ];

  return (
    <>
      {loading ? (
        <LoadingMessage className="page-loading" />
      ) : (
        <>
          {servicesList?.length > 0 && (
            <>
              <div className="services-top-banner wp-banner mb-3">
                <h3 className="mb-0"> <WhatsappDarkIcons /> {planName} </h3>
              </div>
              <div className="card-table-block gtable services-table">
                <CustomTable
                  bootstrap4
                  keyField="id"
                  data={servicesList || []}
                  columns={columns}
                  loading={loading}
                />
              </div>
            </>
          )}
        </>
      )}
    </>
  )
}

export default WpServicesPage