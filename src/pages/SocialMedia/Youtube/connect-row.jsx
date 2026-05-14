import React, { useEffect, useRef, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { LimitCard } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import { YoutubeConnect } from '../../../services/youtube';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import { errorToast, safeBtoa } from '../../../helper';

const RowComponent = ({ item }) => {
  const [loadingToken, setLoadingToken] = useState(false);
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => setExitLimit(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const buttonRef = useRef(null);
  const limitCardRef = useRef(null);
  const { userPermissions } = useSelector((state) => state?.user);
  const GetLinkedinConnect = async (item) => {
    try {
      if (item?.youtube_token == null) {
        localStorage.setItem('project_name', btoa(item?.url));
        localStorage.setItem('table_name', btoa(item?.id));
        localStorage.setItem('project_title', safeBtoa(item?.title));
      }
      setExitLimit(false);
      setLoadingToken(true);
      var { data, status } = await YoutubeConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'youtube');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('youtube'));
        window.location.href = data?.url;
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
      {item?.youtube_token == null && (
        <button
          ref={buttonRef}
          className='connect-link'
          disabled={loadingToken || !userPermissions?.includes('youtube')}
          onClick={() => GetLinkedinConnect(item)}
        >
          Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../assets/images/connect-plane.png')} alt="" />}
        </button>
      )}
      {item?.account_name === null
        ? '-'
        : item?.account_name ? (
          <span className='white-space'>{item?.account_name}</span>
        ) : item?.youtube_token == null ? (
          ''
        ) : (
          <div className='plane-image'>
            <img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" />
          </div>
        )
      }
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
      {/* {exitLimit && (
        <div ref={limitCardRef} style={{ zIndex: '4' }}>
          <LimitCard onClose={() => setExitLimit(false)} />
        </div>
      )} */}
    </div>
  );
};

export default RowComponent;
