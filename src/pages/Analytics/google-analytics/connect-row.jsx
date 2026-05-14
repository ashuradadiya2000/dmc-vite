import React, { useEffect, useRef, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { LimitCard } from '../../../components/icons/icons';
import { toast } from 'react-toastify';
import { GoogleAuthConnect } from '../../../services/google-analytics';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import { errorToast, safeBtoa } from '../../../helper';

const RowComponent = ({ item, handleShow }) => {
  const [loadingToken, setLoadingToken] = useState(false);
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => setExitLimit(false);
  const buttonRef = useRef(null);
  const limitCardRef = useRef(null);
  const { userPermissions } = useSelector((state) => state?.user);


  const GetGoogleConnect = async (item) => {
    try {
      if (item?.project_con_token_count == 0) {
        localStorage.setItem('project_name', btoa(item?.url));
        localStorage.setItem('table_name', btoa(item?.id));
        localStorage.setItem('project_title', safeBtoa(item?.title));
      }
      setLoadingToken(true);
      var { data, status } = await GoogleAuthConnect();
      if (status === 200) {
        localStorage.setItem('page_url', btoa('google-analytics'));
        window.location.href = data?.data;
        setLoadingToken(true);
      }
    } catch (error) {
      setLoadingToken(false);
       
      if (error?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  useEffect(() => {
    if (exitLimit && limitCardRef.current && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const card = limitCardRef.current;
      card.style.position = 'fixed';
      card.style.top = `${buttonRect.bottom + window.scrollY}px`;
      card.style.left = `${buttonRect.left}px`;
    }
  }, [exitLimit]);

  return (

    <div className='limit-card-btn-block'>
      {item?.project_con_token_count == 0 ? <button className='connect-link' disabled={loadingToken || !userPermissions?.includes('google_analytics')} onClick={() => GetGoogleConnect(item)}>Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../assets/images/connect-plane.png')} alt="" />}</button> : item?.property_name && item?.property_id ? item?.property_name : item?.property_name == null && item?.property_id ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.project_con_token_count == 1 && item?.property_id == null && <button className='connect-link' onClick={() => handleShow(item)}>Select Account</button>}
      {userInfo?.parent_id ?
        <div ref={limitCardRef} style={{ zIndex: '4' }}>
          <ConnectAdminModal
            show={exitLimit}
            onHide={handleConnectClose}
          /></div> :
        exitLimit ? (
          <div ref={limitCardRef} style={{ zIndex: '4' }}>
            <LimitCard onClose={() => setExitLimit(false)} />
          </div>
        ) : ''
      }

    </div>
  );
};

export default RowComponent;
