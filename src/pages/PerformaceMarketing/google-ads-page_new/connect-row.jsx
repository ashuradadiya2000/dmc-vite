import React, { useEffect, useRef, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { LimitCard } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import { GoogleConnect, GoogleConnectLogin } from '../../../services/google-ads';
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
      if (item?.id) {
        let token;
        try {
          setLoadingToken(true);
          const loginPayload = {
            username: item?.id,
            password: "123456",
          };
          const { data: loginData, status: loginStatus } = await GoogleConnectLogin(loginPayload);
          if (loginStatus === 200) {
            token = loginData?.token;
          }
        } catch (error) {
           
          errorToast(error);
          return null;
        }
        if (item?.project_con_token_count == 0) {
          localStorage.setItem('project_name', btoa(item?.url));
          localStorage.setItem('table_name', btoa(item?.id));
          localStorage.setItem('project_title', safeBtoa(item?.title));
          localStorage.setItem('google_token', token);
        }
        var { data, status } = await GoogleConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'google_ads');
        if (status === 200) {
          localStorage.setItem('page_url', btoa('google-ads'));
          window.location.href = data;
          setLoadingToken(true);
        }
      }
    } catch (error) {
      setLoadingToken(false);
       
      if (error?.response?.status === 406) {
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
      {item?.project_con_token_count == 0 ? <button className='connect-link' disabled={loadingToken || !userPermissions?.includes('google_ads')} onClick={() => GetGoogleConnect(item)}>Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../assets/images/connect-plane.png')} alt="" />}</button> : ''}
      {item?.project_con_token_count == 1 && item?.g_ads_customer_id == null && item?.g_ads_manager_id == null && <button className='connect-link' onClick={() => handleShow(item)}>Select account</button>}
      {item?.account_name ? <span className='white-space'>{item?.account_name}</span> : item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '' : <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}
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
