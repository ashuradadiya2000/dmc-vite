import React, { useEffect, useState } from 'react';
import TrafficSections from './page-sections';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import moment from 'moment';
import { GSCAuthConnect, GSCCallbackUrl, GSCCaptain, GSCGetToken, GSearchAccount, GSearchDisconnect, GSearchPropertyGet, GSearchPropertyStore, GSearchReport } from '../../../services/google-console';
import GoogleSearchDatePicker from './datepicker';
import { useSelector } from 'react-redux';
import PageTopheader from '../../../components/connection-card/top-header';
import { GSCIcons } from '../../../components/icons/icons';
import SearchSelect from '../../../components/select';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ConnectionCards from '../../../components/connection-card/connection-box';
import DeleteModal from '../../../components/common-modal/delete-modal';
import DisconnectApi from '../../../components/common-api';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../helper';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../components/project-user-modal';
import AISummaryCard from '../../../components/summary-ai';

const GoogleConsolePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const { role, userPermissions } = useSelector((state) => state?.user);
  const [show, setShow] = useState(false);
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState([]);
  const [loadingToken, setLoadingToken] = useState(false);
  const [loading, setLoading] = useState(false);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const todays = new Date();
  todays.setDate(todays.getDate() - 6);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(6, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const end = moment(addPastDate).subtract(-1, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(end)).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [allDataList, setAllDataList] = useState(null);
  const project_id = atob(localStorage.getItem('table_name'));
  const site_property = localStorage.getItem('site_property');
  const [propertiesId, setPropertiesId] = useState('');
  const google_search_token = localStorage.getItem('google_search_token');
  const [tokenInfo, setTokenInfo] = useState(google_search_token);
  const [accountList, setAccountList] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));
  const [modelIcon, setModelIcon] = useState(false);
  const [propertyData, setPropertyData] = useState(false);
  const [disconnectLoading, setDisconnectLoading] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState('');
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
  const handleShow = (id) => {
    setModelIcon(true);
    setShow(true);
    setLoading(false);
  };

  useEffect(() => {
    if (id && reporting === 'true' || role === 'super_admin') {
      GetSearchToken();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, reporting])

  const GetSearchToken = async () => {
    setPropertiesId('')
    try {
      setAuthLoading(true);
      var { data, status } = await GSCGetToken(atob(id));
      if (status === 200) {
        setTokenInfo(data?.data);
        setAiData(null);
        setOpenCollapse(null);
        localStorage.setItem('google_search_token', data?.data);
        if (data?.data == true) {
          await GsGetProperty();
          localStorage.setItem('google_search_token', data?.data);
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);


    }
  };

  const GetGoogleConnect = async () => {
    try {
      setLoadingToken(true);
      var { data, status } = await GSCAuthConnect();
      if (status === 200) {
        localStorage.setItem('page_url', btoa('google-console'));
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
      GoogleSearchCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const GoogleSearchCallback = async () => {
    try {
      var { data, status } = await GSCCallbackUrl(gaaccess_code, atob(id));
      if (status === 200) {
        await GoogleSearchProperty();
        // toast.success(data?.message);
      }
    } catch (error) {


    }
  };

  useEffect(() => {
    if (site_property && propertiesId) {
      GoogleSearchProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  const GoogleSearchProperty = async () => {
    try {
      setAccountLoading(true);
      var { data, status } = await GSearchAccount(atob(id));
      if (status === 200) {
        if (data?.data?.length == 0) {
          setPropertyData(true);
        } else {
          setAccountInfo(data?.data);
          const obj = Array.isArray(data?.data) ? data?.data?.find(item => item?.siteUrl === site_property) : null;
          setAccountList(obj);
          setSelectedProperty(obj);
          setPropertyData(false);
        }
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);

      if (error?.response?.data?.tokenRevoked) {
        setTokenInfo(false);
        setShow(false);
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  };

  const GsGetProperty = async () => {
    try {
      var { data, status } = await GSearchPropertyGet(atob(id));
      if (status === 200) {
        setPropertiesId(data?.data?.siteProperty);
        if (data?.data?.siteProperty) {
          localStorage.setItem('site_property', data?.data?.siteProperty);
          setModelIcon(true);
          setTokenInfo(true);
          localStorage.setItem('google_search_token', true);
        }
        if (data?.data?.siteProperty?.length == 0 || data?.data?.siteProperty === "null" || data?.data?.siteProperty === null) {
          setShow(true);
          GoogleSearchProperty();
        }
      }
    } catch (error) {
    }
  };
  useEffect(() => {
    if (propertiesId) {
      GoogleSearchReport();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  const GoogleSearchReport = async () => {
    setAllDataList(null);
    try {
      if (propertiesId) {
        setLoading(true);
        const formData = new FormData();
        formData.append('siteUrl', propertiesId);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        var { data, status } = await GSearchReport(atob(id), formData);
        if (status === 200) {
          setTokenInfo(true);
          setAllDataList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error?.response?.data?.tokenRevoked) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      } else {
        errorToast(error);
      }
    }
  };
  const GoogleSearchPropertyStore = async (siteUrl) => {
    try {
      if (siteUrl) {
        setPropertyLoading(true);
        localStorage.setItem('site_property', siteUrl);
        const formData = new FormData();
        formData.append('site_url', siteUrl);
        var { data, status } = await GSearchPropertyStore(atob(id), formData);
        if (status === 200) {
          setShow(false);
          setTokenInfo(true);
          localStorage.setItem('google_search_token', true);
          setPropertiesId(siteUrl);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
        setPropertyLoading(false);
      }
      setPropertyLoading(false);
    } catch (error) {
      setTokenInfo(false);
      localStorage.setItem('google_search_token', false);
      setPropertyLoading(false);

      errorToast(error);
    }
  };

  const GoogleDisconnectAccount = async () => {
    try {
      setDisconnectLoading(true);
      var { data, status } = await GSearchDisconnect(project_id);
      if (status === 200) {
        setShowDisconnect(false);
        if (!showReConnect) {
          toast.success(data?.message);
        }
        const keysToRemove = ["google_property_id", "google_account_id", "google_access_token", "google_search_token", "site_property", "page_url"];
        keysToRemove.forEach(function (key) {
          localStorage.removeItem(key);
        });
        await GetSearchToken();
        navigateApiCall(navigate);
        setShow(false);
        await DisconnectApi(id, 'gsc');
      }
      setDisconnectLoading(false);
    } catch (error) {
      setDisconnectLoading(false);

      errorToast(error);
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
      if (propertiesId) {
        const formData = new FormData();
        formData.append('siteUrl', propertiesId);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        const { data, status } = await GSCCaptain(atob(id), formData);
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
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> : <div className='connections-main-block'>
            {google_search_token === "false" || tokenInfo == false || propertiesId === null ?
              <>
                <div className='connections-block'>
                  <h5 className='mb-3'>Connections</h5>
                  <div className='row'>
                    <div className='col-lg-6 col-xxl-5'>
                      <ConnectionCards
                        imageSrc={require('../../../assets/images/connections/google-console.webp')}
                        title="Google Search Console"
                        btnText="Google Search Console"
                        loadingToken={loadingToken}
                        role={role}
                        connectAction={GetGoogleConnect}
                        limit_status={exitLimit}
                        limit_close={setExitLimit}
                        noPermissions={!userPermissions.includes('gsc')}
                      />
                    </div>
                  </div>
                </div></> : ''
            }
            {(google_search_token === "true" || tokenInfo == true) && propertiesId &&
              <>
                <div className='title-list-block mb-2'>
                  <BreadcrumbList
                    className="mb-0"
                    pageName="Google Search Console"
                    color="#134062"
                  />
                  <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                  <ProjectSettingBtn handleShow={setCreateProject} />
                </div>
                <PageTopheader
                  titleClassName="text-lowercase"
                  urlName={accountList?.siteUrl?.replace(/^(?:https?:\/\/)?(?:http?:\/\/)?/i, '')?.replace(/\/+$/, '')}
                  projectName={project_name}
                  bgColor="53.9deg, #0A3956 3.53%, #41639C 85.29%"
                  pageName={<h5><strong>Google</strong> Search Console</h5>}
                  iconName={<GSCIcons />}
                  calendarComponent={
                    <GoogleSearchDatePicker
                      gsearchConsole={true}
                      callback={(start, end, _, periodvalue) => {
                        if (userPermissions.includes('gsc')) {
                          setDateList({ start, end });
                        }
                      }}
                    />
                  }
                  disconnectBtn={
                    <>
                      <button className='btn btn-primary btn-sm me-2' disabled={!userPermissions.includes('gsc')} onClick={() => handleShow(project_id)}>Accounts & Properties</button>
                      <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('gsc')} type="button" onClick={handleShowDisconnect}>
                        <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                      </button>
                    </>
                  }
                />
                <AISummaryCard
                  title="Would you like to know how your site is performing on Google search?"
                  openCollapse={openCollapse}
                  collapseKey="summary-ai"
                  loading={loadingMap["summary-ai"]}
                  handleActionBtn={handleSubmitCaptain}
                  contentText={aiData}
                  errorContent={aiError}
                />
                <TrafficSections
                  allDataList={allDataList}
                  loading={loading}
                />
              </>
            }
          </div>}
          <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Google Search Properties</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <div className='modal-body'>
                <div className="form-group mb-3">
                  <label className="form-label">Url:</label>
                  <SearchSelect
                    options={accountInfo || []}
                    getOptionLabel={(opt) => opt?.siteUrl}
                    getOptionValue={(opt) => opt?.siteUrl}
                    onChange={(item) => {
                      setSelectedProperty(item);
                    }}
                    placeholder="Select account"
                    value={selectedProperty ?? ''}
                    isLoading={accountLoading}
                  />
                  {propertyData && <span className="text-danger mt-2">Your Google Account is not connected with Any GSC Property</span>}
                </div>
              </div>
              <div className='modal-footer'>
                <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
                <button type='button' className='btn btn-primary btn-sm' disabled={!selectedProperty || propertyLoading} onClick={() => GoogleSearchPropertyStore(selectedProperty?.siteUrl)}> Connect {propertyLoading && <Spinner className="ms-2" size='sm' />}</button>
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
        btnComponent={<button type="button" onClick={GoogleDisconnectAccount} disabled={disconnectLoading} className="btn btn-danger btn-sm">
          Yes , Disconnect {disconnectLoading && <Spinner className="ms-2" size='sm' />}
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

export default GoogleConsolePage
