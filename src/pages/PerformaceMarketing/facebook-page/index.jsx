import React, { useEffect, useState } from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { FbMetaAccounts, FbMetaAccountsDetail, FbMetaCallbackUrl, FbMetaConnect } from '../../../services/facebook-meta';
import { toast } from 'react-toastify';
import FacebookMetaTab from './analytics';
import { MetaAdsCaptain, MetaDisconnect, MetaFlag, MetaGetAccount, MetaStoreAccount } from '../../../services/google-api';
import FbMetaDateRangePicker from './datepicker';
import SearchSelect from '../../../components/select';
import { useSelector } from 'react-redux';
import PageTopheader from '../../../components/connection-card/top-header';
import { MetaAdsIcons } from '../../../components/icons/icons';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ConnectionCards from '../../../components/connection-card/connection-box';
import DeleteModal from '../../../components/common-modal/delete-modal';
import DisconnectApi from '../../../components/common-api';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../helper';
import ProjectUserModal from '../../../components/project-user-modal';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import AISummaryCard from '../../../components/summary-ai';

const FaceBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const { role, userPermissions } = useSelector((state) => state?.user);
  const [show, setShow] = useState(false);
  const [accountsData, setAccountsData] = useState([]);
  const [accountsLoading, setAccountsLoading] = useState(false);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false });
  const currentDate = new Date();
  const last37MonthsDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 37, currentDate.getDate());
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [loadingToken, setLoadingToken] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState([]);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const meta_accountid = localStorage.getItem('meta_accountid');
  const [accountId, setAccountId] = useState('');
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [campaignsData, setCampaignsData] = useState([]);
  const fbmeta_access = localStorage.getItem('fbmeta_access');
  const [metaAccess, setMetaAccess] = useState(fbmeta_access);
  const [accountList, setAccountList] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));
  const paid_ads = localStorage.getItem('paid_ads');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [showReConnect, setShowReConnect] = useState(false);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [openCollapse, setOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);
  const [aiError, setAiError] = useState(null);

  const handleShowDisconnect = () => {
    setExpireToken('');
    setShowDisconnect(true);
  };

  const handleClose = () => {
    setShow(false);
  };

  const handleShow = () => {
    setShow(true);
    // FbAccounts();
    setLoadingAccount(false);
  };

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      setShow(true);
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);
  const GetFbFlag = async () => {
    setAccountId('');
    try {
      setAuthLoading(true);
      var { data, status } = await MetaFlag(atob(id));
      if (status === 200) {
        setMetaAccess(data?.data);
        setAiData(null);
        setOpenCollapse(null);
        localStorage.setItem('fbmeta_access', data?.data);
        if (data?.data && data?.data == true) {
          await FbGetAccounts();
        }
        if (data?.data == false) {
          setAccountId('');
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);


    }
  };

  useEffect(() => {
    if (id && paid_ads === 'true' || role === 'super_admin') {
      GetFbFlag();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, paid_ads]);

  const GetFbConnect = async () => {
    try {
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
    if (gaaccess_code && atob(id)) {
      FbCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const FbCallback = async () => {
    try {
      const payload = {
        project_id: atob(id),
        code: gaaccess_code,
      }
      var { data, status } = await FbMetaCallbackUrl(payload);
      if (status === 200) {
        await FbAccounts();
      }
    } catch (error) {
    }
  };

  const FbAccounts = async () => {
    try {
      setAccountsLoading(true);
      const payload = {
        project_id: atob(id)
      }
      var { data, status } = await FbMetaAccounts(payload);
      if (status === 200) {
        setAccountsData(data?.data);
        if (meta_accountid) {
          const obj = Array.isArray(data?.data) ? data?.data?.find(item => item?.id === meta_accountid) : null;
          setAccountList(obj);
          setSelectedAccount(obj);
        }
      }
      setAccountsLoading(false);
    } catch (error) {
      setAccountsLoading(false);
    }
  };

  const FbGetAccounts = async () => {
    try {
      var { data, status } = await MetaGetAccount(atob(id));
      if (status === 200) {
        setAccountId(data?.data?.fb_acc_id);
        localStorage.setItem('fbmeta_access', 'false');
        if (data?.data?.fb_acc_id && data?.data?.fb_acc_id?.length > 0) {
          localStorage.setItem('meta_accountid', data?.data?.fb_acc_id);
          localStorage.setItem('fbmeta_access', 'true');
          FbAccountsDetail(data?.data?.fb_acc_id);
        }
      }
    } catch (error) {
    }
  };
  const FbAccountsDetail = async (fb_acc_id) => {
    try {
      const payload = {
        project_id: atob(id),
        account_id: fb_acc_id
      }
      var { data, status } = await FbMetaAccountsDetail(payload);
      if (status === 200) {
        setAccountList(data?.data);
      }
    } catch (error) {
      if (error?.response?.data?.data?.error?.code === 100) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  };

  const FbStoreAccounts = async (selectedAccount) => {
    setCampaignsData([]);
    try {
      if (selectedAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('fb_acc_id', selectedAccount?.id);
        formData.append('fb_insight_id', '');
        formData.append('fb_insight_token', '');
        var { data, status } = await MetaStoreAccount(atob(id), formData);
        if (status === 200) {
          setShow(false);
          localStorage.setItem('fbmeta_access', 'true');
          setMetaAccess(true);
          localStorage.setItem('meta_accountid', selectedAccount?.id);
          setAccountId(selectedAccount?.id);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      localStorage.setItem('fbmeta_access', 'false');
      setMetaAccess(false);
      setLoadingAccount(false);

    }
  };

  const handleMetaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await MetaDisconnect(atob(id));
      if (status === 200) {
        setShow(false);
        setShowDisconnect(false);
        if (!showReConnect) {
          toast.success(data?.message);
        }
        ['fbpage_url', 'meta_accountid', 'fb_insight_id', 'fb_insight_token']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('fbmeta_access', 'false');
        await GetFbFlag();
        navigateApiCall(navigate);
        await DisconnectApi(id, 'fb_ads');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);

    }
  };

  const GetGoogleReConnect = async () => {
    try {
      await handleMetaDestroy();
      await GetFbConnect();
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleSubmitCaptain = async (key) => {
    const isCurrentlyOpen = openCollapse === key;

    if (isCurrentlyOpen) {
      setOpenCollapse(null);
      return;
    }

    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setOpenCollapse(key);

    try {
      if (campaignsData?.length > 0) {
        const finalData = campaignsData?.map((item) => {
          const { actions, ads, ...rest } = item;
          return rest;
        });
        const payload = {
          data: finalData
        };
        const { data, status } = await MetaAdsCaptain(atob(id), payload);
        if (status === 200) {
          setAiData(data?.data);
        }
      } else {
        setAiError('The campaign is not retrieved. Please try again at the same time.')
      }
    } catch (error) {
      console.error("error", error);
      if (error?.response?.data?.message) {
        setAiError(error?.response?.data?.message);
      }
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 3000);
    }
  };
  return (
    <>
      {paid_ads === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> :
            <div className='connections-block facebook-meta-block'>
              <div className='analytics-card'>
                {(fbmeta_access == 'false' || metaAccess == false) && !accountId ?
                  <>
                    <h5 className='mb-3'>Connections</h5>
                    <div className='row'>
                      <div className='col-lg-6 col-xxl-5'>
                        <ConnectionCards
                          imageSrc={require('../../../assets/images/connections/meta-ads.webp')}
                          title="Meta Ads"
                          btnText="Meta Ads"
                          loadingToken={loadingToken}
                          role={role}
                          connectAction={GetFbConnect}
                          limit_status={exitLimit}
                          limit_close={setExitLimit}
                          noPermissions={!userPermissions.includes('facebook_ads')}
                        />
                      </div>
                    </div>
                  </>
                  : ''}
                {fbmeta_access === 'true' && accountId &&
                  <div className='connections-wrapper'>
                    <div className='title-list-block mb-2'>
                      <BreadcrumbList
                        className='mb-0'
                        pageName="Meta Ads"
                        color="#00468B"
                      />
                      <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                      <ProjectSettingBtn handleShow={setCreateProject} />
                    </div>
                    <PageTopheader
                      urlName={accountList?.name?.replaceAll('_', ' ')}
                      projectName={project_name}
                      bgColor="90deg, #0068EA -4.3%, #00468B 99.1%"
                      pageName={<h5><strong>Meta</strong> Ads</h5>}
                      iconName={<MetaAdsIcons fill="#ffffff" />}
                      calendarComponent={
                        <FbMetaDateRangePicker
                          callback={(start, end, _, periodvalue, selectCustomDate) => {
                            if (userPermissions.includes('facebook_ads')) {
                              setCampaignsData([]);
                              setSelectChartStatus({ periodvalue, selectCustomDate });
                              setSelectCustomDate({ start, end });
                            }
                          }}
                        />
                      }
                      disconnectBtn={
                        <button className='btn btn-danger btn-sm' type="button" disabled={!userPermissions.includes('facebook_ads')} onClick={handleShowDisconnect}>
                          <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                        </button>
                      }
                    />
                    <AISummaryCard
                      title="Would you like to know your Meta Ads performance?"
                      openCollapse={openCollapse}
                      collapseKey="summary-ai"
                      loading={loadingMap["summary-ai"]}
                      dataLoading={campaignsData?.length === 0}
                      handleActionBtn={handleSubmitCaptain}
                      contentText={aiData}
                      errorContent={aiError}
                    />
                    <FacebookMetaTab
                      dateList={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                      accountId={accountId}
                      setCampaignsData={setCampaignsData}
                      campaignsData={campaignsData}
                    />
                  </div>
                }
              </div>
            </div>
          }
          <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Connect Facebok Ads Account</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <div className='modal-body'>
                <div className="form-group mb-3">
                  <label className="form-label">Account name:</label>
                  <SearchSelect
                    options={accountsData || []}
                    getOptionLabel={(opt) => opt?.name}
                    getOptionValue={(opt) => opt?.name}
                    onChange={(item) => {
                      setSelectedAccount(item);
                      localStorage.removeItem('fb_insight_id');
                    }}
                    placeholder="Select account"
                    value={selectedAccount ?? ''}
                    // isSearchable={false}
                    formatOptionLabel={accountsData => (
                      <div className="project-item">
                        <span>{accountsData?.name?.replaceAll('_', ' ')}</span>
                      </div>
                    )}
                    isLoading={accountsLoading}
                  />
                </div>
              </div>
              <div className='modal-footer'>
                {accountsData?.length === 0 &&
                  <button className='btn btn-danger btn-sm' disabled={loadingDestroy} type="button" onClick={handleMetaDestroy}>
                    Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
                  </button>
                }
                <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
                <button className='btn btn-primary btn-sm' disabled={!selectedAccount || loadingAccount} type="button" onClick={() => FbStoreAccounts(selectedAccount)}>
                  Connect {loadingAccount && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
            </>
          </Modal>
        </>
      }
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleMetaDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={expireToken?.message}
        connectAction={GetGoogleReConnect}
        loadingToken={loadingDestroy || loadingToken}
      />
      <ProjectSettingModal
        updateItem={{ id: atob(id) }}
        handleClose={() => setCreateProject(false)}
        show={createProject}
      />
      <ProjectUserModal
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        userModalShow={userModalOpen}
        setUserModalShow={setUserModalOpen}
      />
    </>
  )
}

export default FaceBookPage
