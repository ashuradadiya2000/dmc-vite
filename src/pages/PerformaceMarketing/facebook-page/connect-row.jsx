import React, { useEffect, useRef, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { LimitCard } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import { FbMetaConnect } from '../../../services/facebook-meta';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import { errorToast, safeBtoa } from '../../../helper';

const RowComponent = ({ item, handleShow }) => {
  const [loadingToken, setLoadingToken] = useState(false);
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => setExitLimit(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const buttonRef = useRef(null);
  const limitCardRef = useRef(null);
  const { userPermissions } = useSelector((state) => state?.user);

  const FbConnectMeta = async (item) => {
    try {
      if (item?.project_con_token_count == 0) {
        localStorage.setItem('project_name', btoa(item?.url));
        localStorage.setItem('table_name', btoa(item?.id));
        localStorage.setItem('project_title', safeBtoa(item?.title));
        localStorage.removeItem('facebook_dashboard');
      }
      setLoadingToken(true);
      var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb_meta');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('facebook'));
        window.location.href = data?.data;
        setLoadingToken(true);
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
      {item?.project_con_token_count == 0 ? <button className='connect-link' disabled={loadingToken || !userPermissions?.includes('facebook_ads')} onClick={() => FbConnectMeta(item)}>Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../assets/images/connect-plane.png')} alt="" />}</button> : item?.account_name ? <span style={{ whiteSpace: 'wrap' }}>{item?.account_name}</span> : item?.account_name == null && item?.fb_acc_id !== null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.project_con_token_count == 1 && item?.fb_acc_id == null ? <button className='connect-link' onClick={() => handleShow(item)}>Select account</button> : '-'}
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
