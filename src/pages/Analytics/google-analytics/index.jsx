import React, { useEffect, useState } from 'react';
import TrafficSections from './page-sections';
import { Ga4Captain, GaAccountProperty, GaCallbackUrl, GaDisconnectAccount, GaGetToken, GaMetrics, GaPropertyGet, GaPropertyStore, GoogleAuthConnect } from '../../../services/google-analytics';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import moment from 'moment';
import MetricsData from './page-sections/metrics';
import AnalyticsDateRangePicker from './datepicker';
import { useSelector } from 'react-redux';
import PageTopheader from '../../../components/connection-card/top-header';
import { GoogleAnalyticsIcon } from '../../../components/icons/icons';
import SearchSelect from '../../../components/select';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ConnectionCards from '../../../components/connection-card/connection-box';
import DeleteModal from '../../../components/common-modal/delete-modal';
import DisconnectApi from '../../../components/common-api';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../helper';
import ProjectUserModal from '../../../components/project-user-modal';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import AISummaryCard from '../../../components/summary-ai';

const AnalyticsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const { role, userPermissions } = useSelector((state) => state?.user);
  const [show, setShow] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [metricsList, setMetricsList] = useState([]);
  const google_account_id = localStorage.getItem('google_account_id');
  const project_id = atob(localStorage.getItem('table_name'));
  const google_property_id = localStorage.getItem('google_property_id');
  const [propertiesId, setPropertiesId] = useState('');
  const google_access_token = localStorage.getItem('google_access_token');
  const [tokenInfo, setTokenInfo] = useState(Boolean(google_access_token));
  const [accountInfo, setAccountInfo] = useState(null);
  const [accountInfoLoading, setAccountInfoLoading] = useState(false);
  const [accountList, setAccountList] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));
  const [modelIcon, setModelIcon] = useState(false);
  const [disconnectLoading, setDisconnectLoading] = useState(false);
  const [conversionsList, setConversionsList] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [selectedProperties, setSelectedProperties] = useState('');
  const reporting = localStorage.getItem('ga_or_gsc');
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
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
    setModelIcon(true);
    setShow(true);
  };

  useEffect(() => {
    if (reporting === 'true' || role === 'super_admin') {
      GetToken();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, reporting])

  const GetToken = async () => {
    // setPropertiesId('');
    try {
      setAuthLoading(true);
      var { data, status } = await GaGetToken(atob(id));
      if (status === 200) {
        setTokenInfo(data?.data);
        setAiData(null);
        setOpenCollapse(null);
        // localStorage.setItem('google_access_token', data?.data);
        if (data?.data == true) {
          // await GoogleAccountProperty();
          await GaProperty();
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);
    }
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

  const GetGoogleConnect = async () => {
    try {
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

  const GetGoogleReConnect = async () => {
    try {
      await GoogleDisconnectAccount();
      await GetGoogleConnect();
    } catch (error) {

    }
  };

  useEffect(() => {
    if (gaaccess_code && atob(id)) {
      GoogleGetCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const GoogleGetCallback = async () => {
    try {
      var { status } = await GaCallbackUrl(gaaccess_code, atob(id));
      if (status === 200) {
        await GoogleAccountProperty();
      }
    } catch (error) {

      errorToast(error);
    }
  };

  useEffect(() => {
    if (google_property_id) {
      GoogleAccountProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [google_property_id]);

  const GoogleAccountProperty = async (item) => {
    try {
      setAccountInfoLoading(true);
      var { data, status } = await GaAccountProperty(atob(id));
      if (status === 200) {
        if (item?.ga_account_id === null && item?.ga_property_id === null) {
          setShow(true);
        }
        setAccountInfo(data?.data?.accounts);
        const obj = Array.isArray(data?.data?.accounts) ? data?.data?.accounts?.find(item => item?.accountId === google_account_id) : null;
        setAccountList(obj);
        setSelectedAccount(obj);
        const selectProperties = obj?.propertySummaries?.find(el => el?.propertyId === google_property_id);
        setSelectedProperties(selectProperties)
      }
      setAccountInfoLoading(false);
    } catch (error) {
      setAccountInfoLoading(false);

      if (error?.response?.data?.tokenRevoked) {
        localStorage.setItem('google_access_token', false);
        setShowReConnect(true);
        setAccountInfo('');
        setSelectedAccount('');
        setSelectedProperties('')
        setExpireToken(error?.response?.data);
        setShow(false);
        setTokenInfo(false);
        localStorage.setItem('google_access_token', false);
      }
    }
  };

  const GooglePropertyStore = async (selectedAccount, selectedProperties) => {
    try {
      if (selectedAccount?.accountId && selectedProperties?.propertyId) {
        setLoading(true);
        const formData = new FormData();
        formData.append('gaAccountId', selectedAccount?.accountId);
        formData.append('gaPropertyId', selectedProperties?.propertyId);
        var { data, status } = await GaPropertyStore(atob(id), formData);
        if (status === 200) {
          setShow(false);
          setTokenInfo(true);
          localStorage.setItem('google_access_token', true);
          setPropertiesId(selectedProperties?.propertyId);
          localStorage.setItem('google_account_id', selectedAccount?.accountId);
          localStorage.setItem('google_property_id', selectedProperties?.propertyId);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
        setLoading(false);
      }
    } catch (error) {
      setTokenInfo(false);
      localStorage.setItem('google_access_token', false);
      setLoading(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    if (google_property_id) {
      GoogleMetrics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, google_property_id]);

  const GoogleMetrics = async () => {
    setMetricsList([]);
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('propertyId', google_property_id);
      formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
      formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
      formData.append('projectId', atob(id));
      var { data, status } = await GaMetrics(formData);
      if (status === 200) {
        setMetricsList(data?.data);
        setShow(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error?.response?.data?.tokenRevoked) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
        setShow(false);
        setTokenInfo(false);
        setAccountInfo('');
        setSelectedAccount('');
        setSelectedProperties('')
        localStorage.setItem('google_access_token', false);
      } else {
        errorToast(error);
      }
    }
  };

  const GaProperty = async () => {
    try {
      var { data, status } = await GaPropertyGet(atob(id));
      if (status === 200) {
        setPropertiesId(data?.data?.ga_property_id);
        if (data?.data?.ga_property_id && data?.data?.ga_account_id) {
          setModelIcon(true);
          localStorage.setItem('google_access_token', true);
          localStorage.setItem('google_property_id', data?.data?.ga_property_id);
          localStorage.setItem('google_account_id', data?.data?.ga_account_id);
        } else if (data?.data?.ga_account_id === null && data?.data?.ga_property_id === null) {
          localStorage.setItem('google_access_token', false);
          setTokenInfo(false);
          // setShow(true);
          GoogleAccountProperty(data?.data);
        }
      }
    } catch (error) {


    }
  };

  const GoogleDisconnectAccount = async () => {
    try {
      setDisconnectLoading(true);
      var { data, status } = await GaDisconnectAccount(project_id);
      if (status === 200) {
        if (!showReConnect) {
          toast.success(data?.message);
        }
        await GetToken();
        ["google_property_id", "google_account_id", "google_access_token", "google_search_token", "site_property", "page_url"]?.forEach(key => localStorage.removeItem(key));
        setShowDisconnect(false);
        navigateApiCall(navigate);
        setShow(false);
        await DisconnectApi(id, 'analytics');
      }
      setDisconnectLoading(false);
    } catch (error) {
      setDisconnectLoading(false);

      errorToast(error);
    }
  };
  const handleSelectAccount = (obj) => {
    setSelectedAccount(obj);
    setSelectedProperties(null);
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
      if (google_property_id) {
        const formData = new FormData();
        formData.append('propertyId', google_property_id);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        const { data, status } = await Ga4Captain(atob(id), formData);
        if (status === 200) {
          setAiData(data?.data);
        }
      }
    } catch (error) {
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
      {reporting === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> :
            <div className='connections-main-block'>
              {tokenInfo == false || google_access_token === 'false' || google_property_id == 0 && google_account_id == 0 ?
                <>
                  <div className='connections-block'>
                    <h5 className='mb-3'>Connections</h5>
                    <div className='row'>
                      <div className='col-lg-6 col-xxl-5'>
                        <ConnectionCards
                          imageSrc={require('../../../assets/images/connections/google-analytics.webp')}
                          title="Google Analytics"
                          btnText="Google Analytics"
                          loadingToken={loadingToken}
                          role={role}
                          connectAction={GetGoogleConnect}
                          limit_status={exitLimit}
                          limit_close={setExitLimit}
                          noPermissions={!userPermissions.includes('google_analytics')}
                        />
                      </div>
                    </div>
                  </div></> : ''
              }
              {(tokenInfo == true || google_access_token === "true") && google_property_id != 0 && google_account_id != 0 &&
                <>
                  <div className='title-list-block mb-2'>
                    <BreadcrumbList
                      className="mb-0"
                      pageName="Google Analytics"
                      color="#FF7400"
                    />
                    <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                    <ProjectSettingBtn handleShow={setCreateProject} />
                  </div>
                  <PageTopheader
                    urlName={accountList?.accountName}
                    projectName={project_name}
                    bgColor="90deg, #FF7400 -4.3%, #FF7700 45.02%, #FFC800 99.1%"
                    pageName={<h5><strong>Google</strong> Analytics</h5>}
                    iconName={<GoogleAnalyticsIcon />}
                    calendarComponent={
                      <AnalyticsDateRangePicker
                        callback={(start, end, _, periodvalue) => {
                          if (userPermissions.includes('google_analytics')) {
                            setDateList({ start, end });
                            setPageLoading(true);
                          }
                        }}
                      />
                    }
                    disconnectBtn={
                      <>
                        <button className='btn btn-primary btn-sm me-2' disabled={!userPermissions.includes('google_analytics')} onClick={handleShow}>Accounts & Properties</button>
                        <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('google_analytics')} type="button" onClick={handleShowDisconnect}>
                          <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                        </button>
                      </>
                    }
                  />
                  <AISummaryCard
                    title="Do you want a quick summary of your website traffic and user behaviour?"
                    openCollapse={openCollapse}
                    collapseKey="summary-ai"
                    loading={loadingMap["summary-ai"]}
                    handleActionBtn={handleSubmitCaptain}
                    contentText={aiData}
                    errorContent={aiError}
                  />
                  <MetricsData
                    metricsList={metricsList}
                    loading={loading}
                    conversionsList={conversionsList}
                  />
                  <TrafficSections
                    dateList={dateList}
                    propertiesId={propertiesId}
                    setConversionsList={setConversionsList}
                  />
                </>
              }
            </div>
          }
          <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Connect Google Analytics</h5>
                {modelIcon && <button type="button" className="btn-close" onClick={handleClose}></button>}
              </div>
              <div className='modal-body'>
                <div className="form-group mb-3">
                  <label className="form-label">Google Analytics accounts:</label>
                  <SearchSelect
                    options={accountInfo || []}
                    getOptionLabel={(opt) => opt?.accountName}
                    getOptionValue={(opt) => opt?.accountId}
                    onChange={(obj) => {
                      handleSelectAccount(obj);
                    }}
                    placeholder="Select account"
                    value={selectedAccount ?? ''}
                    isLoading={accountInfoLoading}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Properties & Apps:</label>
                  <SearchSelect
                    options={selectedAccount?.propertySummaries || []}
                    getOptionLabel={(opt) => opt.propertyName}
                    getOptionValue={(opt) => opt.propertyId}
                    onChange={(obj) => {
                      setSelectedProperties(obj);
                    }}
                    isDisabled={!selectedAccount}
                    placeholder="Select Properties"
                    value={selectedProperties ?? ''}
                  />
                </div>
              </div>
              <div className='modal-footer'>
                <div className='ms-auto'>
                  <button type='button' className='btn btn-secondary btn-sm me-2' onClick={() => {
                    setShow(false);
                  }}> Cancel </button>
                  <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || !selectedProperties || loading} onClick={() => GooglePropertyStore(selectedAccount, selectedProperties)}> Connect {loading && <Spinner className="ms-2" size='sm' />}</button>

                </div>
              </div>
            </>
          </Modal>
        </>
      }
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText='Are you sure, you want to disconnect this Account?'
        btnComponent={<button type="button" onClick={GoogleDisconnectAccount} disabled={disconnectLoading} className="btn btn-danger btn-sm">Yes , Disconnect  {disconnectLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={expireToken?.message}
        connectAction={GetGoogleReConnect}
        loadingToken={disconnectLoading || loadingToken}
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

export default AnalyticsPage
