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
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => setExitLimit(false);
  const buttonRef = useRef(null);
  const limitCardRef = useRef(null);
  const { userPermissions } = useSelector((state) => state?.user);

  const FbConnectMeta = async (item) => {
    try {
      if (item?.fb_insight_token == null) {
        localStorage.setItem('project_name', btoa(item?.url));
        localStorage.setItem('table_name', btoa(item?.id));
        localStorage.setItem('project_title', safeBtoa(item?.title));
      }
      setExitLimit(false);
      setLoadingToken(true);
      var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('facebook-insights'));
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
    <>
      {item?.error_message ? <div className='custom-tooltip'>
        <span className='dashboard-error'> {item?.error_message} </span>
        <span className="hover-tooltip">{item?.error_message}</span>
      </div> :
        <div className='limit-card-btn-block'>
          {item?.fb_insight_token == null && <button className='connect-link' disabled={loadingToken || !userPermissions?.includes('facebook')} onClick={() => FbConnectMeta(item)}>Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../assets/images/connect-plane.png')} alt="" />}</button>}
          {item?.fb_insight_token && item?.fb_insight_id ? item?.account_name ? <span className='white-space'>{item?.account_name}</span> : item?.account_name == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.fb_insight_token && item?.fb_insight_id == null && <button className='connect-link' onClick={() => handleShow(item)}>Select account</button> : ''}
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
      }
    </>
  );
};

export default RowComponent;
