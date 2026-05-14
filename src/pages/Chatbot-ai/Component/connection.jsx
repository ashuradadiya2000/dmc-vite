import React, { useState } from 'react'
import { errorToast, isArrayValid, safeBtoa } from '../../../helper'
import { GSCAuthConnect } from '../../../services/google-console';
import { useSelector } from 'react-redux';
import { GoogleAuthConnect } from '../../../services/google-analytics';
import { Modal, Spinner } from 'react-bootstrap';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import { LimitCardModal } from '../../../components/icons/icons';
import { FbMetaConnect } from '../../../services/facebook-meta';
import { GoogleConnect, GoogleConnectLogin } from '../../../services/google-ads';
import { InstaConnect } from '../../../services/instagram';
import BacklinkCrawlingPopup from '../../Backlink/crawling-popup';
import AuditCrawlingPopup from '../../WebsiteAudit/audit-crawling-popup';
import AddProjectPage from '../../AddProjectForm';

const ConnectionProjectList = ({ selectedProject, wpPlatFormData, setSelectPlatForm, selectPlatForm }) => {
  const [loadingToken, setLoadingToken] = useState(null);
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions } = useSelector((state) => state?.user);
  const handleConnectClose = () => setExitLimit(false);
  const [showBacklink, setShowBacklink] = useState(false);
  const handleBacklinkClose = () => setShowBacklink(false);
  const [auditShow, setAuditShow] = useState(false);
  const handleAuditClose = () => setAuditShow(false);
  const [showUpdate, setShowUpdate] = useState(false)

  const handleCloseUpdate = () => {
    localStorage.removeItem("setup_project");
    setShowUpdate(false);
    setLoadingToken(null);
  };

  const GetGoogleConnect = async (item) => {
    try {
      setLoadingToken(item?.key);
      localStorage.setItem('project_name', btoa(selectedProject?.url));
      localStorage.setItem('table_name', btoa(selectedProject?.id));
      localStorage.setItem('project_title', safeBtoa(selectedProject?.title));
      if (item?.key === 'gsc' && userPermissions?.includes(item?.permissions)) {
        var { data, status } = await GSCAuthConnect();
        if (status === 200) {
          localStorage.setItem('page_url', btoa('google-console'));
          window.location.href = data?.data;
          setLoadingToken(item?.key);
        }
      } else if (item?.key === 'googleAnalytics' && userPermissions?.includes(item?.permissions)) {
        var { data, status } = await GoogleAuthConnect();
        if (status === 200) {
          localStorage.setItem('page_url', btoa('google-analytics'));
          window.location.href = data?.data;
          setLoadingToken(item?.key);
        }
      } else if (item?.key === 'googleAds' && userPermissions?.includes(item?.permissions)) {
        let token;
        try {
          setLoadingToken(item?.key);
          const loginPayload = {
            username: selectedProject?.id,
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
        localStorage.setItem('google_token', token);
        var { data, status } = await GoogleConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'google_ads');
        if (status === 200) {
          localStorage.setItem('page_url', btoa('google-ads'));
          window.location.href = data;
          setLoadingToken(item?.key);
        }
      } else if (item?.key === 'metaAds' && userPermissions?.includes(item?.permissions)) {
        var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb_meta');
        if (status === 200) {
          localStorage.setItem('fbpage_url', btoa('facebook'));
          window.location.href = data?.data;
          setLoadingToken(item?.key);
        }
      } else if (item?.key === 'fbInsight' && userPermissions?.includes(item?.permissions)) {
        var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb');
        if (status === 200) {
          localStorage.setItem('fbpage_url', btoa('facebook-insights'));
          window.location.href = data?.data;
          setLoadingToken(item?.key);
        }
      }else if (item?.key === 'instagram' && userPermissions?.includes(item?.permissions)) {
        var { data, status } = await InstaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'insta');
        if (status === 200) {
          localStorage.setItem('fbpage_url', btoa('ins-insights'));
          window.location.href = data?.data;
          setLoadingToken(true);
        }
      } else if (item?.key === "backlink" && userPermissions?.includes(item?.permissions)) {
        setShowBacklink(true);
        setLoadingToken(null);
      } else if (item?.key === "seo_status" && userPermissions?.includes(item?.permissions)) {
        setAuditShow(true);
        setLoadingToken(null);
      } else if (item?.key === "is_ranking_setup" && userPermissions?.includes(item?.permissions)) {
        localStorage.setItem("connect_setup_project", true);
        localStorage.setItem("setup_project", false);
        localStorage.removeItem("ranking_dashboard");
        localStorage.setItem('update_project', true)
        localStorage.setItem('ranking_project', true);
        setShowUpdate(true);
        setLoadingToken(null);
      } else {
        setLoadingToken(null);
        // toast.error('You have no access. Please contact your admin.');
      }
      // else if (item?.key === 'linkedIn' && userPermissions?.includes('linkedin')) {
      //   var { data, status } = await LinkedinConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'linkedin');
      //   if (status === 200) {
      //     localStorage.setItem('fbpage_url', btoa('linkedin-insights'));
      //     window.location.href = data?.url;
      //     setLoadingToken(true);
      //   }
      // }

    } catch (error) {
      setLoadingToken(null);
      if (error?.response?.data?.hasLimitOver === true || error?.response?.status === 406) {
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

  const handleConnection = (el) => {
    if (selectedProject?.[el?.key] === 4) {
      GetGoogleConnect(el)
    } else if (selectedProject?.[el?.key]) {
      setSelectPlatForm(el);
    } else {
      GetGoogleConnect(el)
    }
  }
  return (
    <>
      <ul className='wp-project-connection-list'>
        {isArrayValid(wpPlatFormData)?.map((el, index) => {
          return (
            userPermissions?.includes(el?.permissions) ? <li key={index} className={`${selectedProject?.[el?.key] === 4 ? 'bg-inactive' : selectedProject?.[el?.key] ? 'bg-active' : 'bg-inactive'} ${selectPlatForm?.key === el?.key ? 'active' : ''} `} disabled={loadingToken === el?.key} onClick={() => handleConnection(el)}>
              <span>{el?.icon}{el?.title}</span>
              {loadingToken === el?.key ? <Spinner className="ms-auto" size='sm' style={{ color: '#45025e' }} /> : <i className="ri-circle-fill"></i>}
            </li> : ''
          )
        })}
      </ul>
      {userInfo?.parent_id ?
        <ConnectAdminModal show={exitLimit} onHide={handleConnectClose} /> :
        exitLimit ? (
          <LimitCardModal show={exitLimit} onHide={handleConnectClose} />
        ) : ''
      }
      <Modal show={showBacklink} onHide={handleBacklinkClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">Backlink Analysis</h5>
          <button type="button" className="btn-close" onClick={handleBacklinkClose}></button>
        </div>
        <div className='modal-body'>
          <BacklinkCrawlingPopup
            setShow={setShowBacklink}
          />
        </div>
      </Modal>
      <Modal show={auditShow} onHide={handleAuditClose} keyboard={false} backdrop="static" centered>
        <div className="modal-header ghead">
          <h5 className="modal-title"> Connect Site Audit</h5>
          <button type="button" className="btn-close" onClick={handleAuditClose}></button>
        </div>
        <div className='modal-body'>
          <AuditCrawlingPopup
            setShow={setAuditShow}
          />
        </div>
      </Modal>
      <Modal show={showUpdate} onHide={handleCloseUpdate} size="xl" centered className='project-modal add-user-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setShowUpdate}
              connection_page={true}
            />
          </div>
        </>
      </Modal>
    </>
  )
}

export default ConnectionProjectList
