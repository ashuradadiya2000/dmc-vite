import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../components/table';
import CustomProgressBar from '../../../../components/custom-progressbar';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { getWpProgressColor } from '../../../../helper';
import { WhatsappDarkIcons } from '../../../../components/icons/icons';

const WpServicesPage = () => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const [planName, setPlanName] = useState('');
  const [loading, setLoading] = useState(false);

  // Static data
  const staticData = {
    name: "Message Plan",
    total_msg: 110,
    total_reachedmsg: 10,
  };

  useEffect(() => {
    GetWpServicesList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const GetWpServicesList = () => {
    try {
      setLoading(true);
      const dataList = [{
        total_msg: staticData.total_msg,
        total_reachedmsg: staticData.total_reachedmsg,
      }];
      setPlanName(staticData.name);
      setServicesList(dataList);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      toast.error("Error fetching data.");
    }
  };

  const handleNavigate = async () => {
    localStorage.setItem('project_message_over', true);
    navigate('/chatbot');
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
        );
      },
    },
    {
      dataField: 'total_reachedmsg',
      text: 'AVAILABILITY',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <span>{item?.total_reachedmsg ?? 0}/{item?.total_msg ?? 0}</span>
        );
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
        );
      },
    },
  ];

  return (
    <>
      {
        servicesList?.length > 0 ? <>
          <div className='services-top-banner wp-banner mb-3'>
            <h3 className='mb-0'>{loading ? <Spinner animation="grow" size="sm" variant="secondary" /> : <><WhatsappDarkIcons /> {planName}</>}</h3>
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
        </> : ''
      }
    </>
  );
}

export default WpServicesPage;
