import React, { useEffect, useState } from 'react'
import LikesBox from './components/likesbox'
import LikesChart from './components/likes-chart'
import LocationCharts from './components/location-chart'
import AgeChart from './components/age-chart'
import { FbMetaConnect, FbMetaInsightPages, FbMetaInteractions, FbMetaPages } from '../../../../services/facebook-meta'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import moment from 'moment'
import { MetaInsightDisconnect, MetaGetInsightAccount, MetaStoreInsightAccount, SocialFlag } from '../../../../services/google-api'
import { toast } from 'react-toastify'
import { Modal, OverlayTrigger, Spinner, Tab, Tabs, Tooltip, } from 'react-bootstrap'
import SearchSelect from '../../../../components/select';
import FbInsightsDateRangePicker from './datepicker'
import InsightsTable from './components/insights-table/insights-table'
import WeekChart from './components/week-chart'
import ImpressionChart from './components/impression-chart'
import InsightsStoryTable from './components/insights-table/insights-story-table';
import { useSelector } from 'react-redux'
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card'
import ConnectionCards from '../../../../components/connection-card/connection-box'
import DeleteModal from '../../../../components/common-modal/delete-modal'
import { ConnectionHeader, TopConnectHeader } from '../../top-header'
import DisconnectApi from '../../../../components/common-api'
import ReConnectModal from '../../../../components/common-modal/reconnect-modal'
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../../helper'
import ProjectSettingModal from '../../../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../../../components/project-user-modal'
const FbInsights = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false, 'periodName': "Last 7 Days" });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [selectAccountList, setSelectAccountList] = useState([]);
  const [show, setShow] = useState(false);
  const [pageData, setPageData] = useState([]);
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const meta_accountid = localStorage.getItem('meta_accountid');
  const fb_insight_id = localStorage.getItem('fb_insight_id');
  const [fbPageId, setFbPageId] = useState('');
  const fb_insight_token = localStorage.getItem('fb_insight_token');
  const [fbInsightsToken, setFbInsightsToken] = useState(fb_insight_token);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  const [postData, setPostData] = useState([]);
  const [storyData, setStoryData] = useState([]);
  const [postStatsData, setPostStatsData] = useState(null);
  const meta_access = localStorage.getItem('meta_access');
  const [metaAccess, setMetaAccess] = useState(meta_access);
  const [loadingPageData, setLoadingPageData] = useState(false);
  const [insightsData, setInsightsData] = useState([]);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const social_media_profiles = localStorage.getItem('social_media_profiles');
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

  const handleShowDisconnect = () => {
    setExpireToken('');
    setShowDisconnect(true);
  };
  const handleClose = () => {
    setShow(false);
  };

  const handleShow = () => {
    setShow(true);
    setFbInsightsToken('');
    setFbPageId('');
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
    try {
      setAuthLoading(true);
      var { data, status } = await SocialFlag(atob(id));
      if (status === 200) {
        setMetaAccess(data?.data?.metaFbStatus);
        localStorage.setItem('meta_access', data?.data?.metaFbStatus);
        if (data?.data?.metaFbStatus == true) {
          await FbGetAccounts();
        } else if (data?.data?.metaFbStatus == false) {
          setFbInsightsToken('');
          setFbPageId('');
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (id && social_media_profiles === 'true' || role === 'super_admin') {
      GetFbFlag();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, social_media_profiles]);

  const FbGetAccounts = async () => {
    try {
      var { data, status } = await MetaGetInsightAccount(atob(id));
      if (status === 200) {
        setFbPageId(data?.data?.fb_insight_id);
        setFbInsightsToken(data?.data?.fb_insight_token);
        localStorage.setItem('meta_access', 'false');
        if (data?.data?.fb_insight_id && data?.data?.fb_insight_token) {
          localStorage.setItem('fb_insight_id', data?.data?.fb_insight_id);
          localStorage.setItem('fb_insight_token', data?.data?.fb_insight_token);
          localStorage.setItem('meta_access', 'true');
        } else if (data?.data?.fb_insight_id === null && data?.data?.fb_insight_token) {
          setShowReConnect(true);
          setExpireToken({ message: 'Your authentication process has not been done, please reconnect again.' });
        }
      }
    } catch (error) {

    }
  };

  useEffect(() => {
    if (gaaccess_code && atob(id)) {
      FbGetPages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const FbGetPages = async () => {
    try {
      setLoadingPageData(true);
      const payload = {
        project_id: atob(id),
        code: gaaccess_code,
      }
      var { data, status } = await FbMetaPages(payload);
      if (status === 200) {
        setPageData(data?.data);
        if (meta_accountid) {
          const obj = Array.isArray(data?.data) ? data?.data?.find(item => item?.id === fb_insight_id) : null;
          setSelectedPageAccount(obj);
          setSelectAccountList(obj);
        }
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);
      setMetaAccess(false);
      setFbInsightsToken('');
      setFbPageId('');

    }
  };

  const GetFbConnect = async () => {
    try {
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

  const FbStoreAccounts = async (selectedPageAccount) => {
    setChartData([]);
    setLocationChart([]);
    setLocationCountry([]);
    setPostData([]);
    setStoryData([]);
    try {
      if (selectedPageAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('fb_insight_id', selectedPageAccount?.id);
        formData.append('fb_insight_token', selectedPageAccount?.access_token);
        var { data, status } = await MetaStoreInsightAccount(atob(id), formData);
        if (status === 200) {
          setShow(false);
          localStorage.setItem('meta_access', 'true');
          setMetaAccess(true);
          setFbPageId(selectedPageAccount?.id);
          setFbInsightsToken(selectedPageAccount?.access_token);
          setSelectAccountList(selectedPageAccount);
          localStorage.setItem('fb_insight_id', selectedPageAccount?.id);
          localStorage.setItem('fb_insight_token', selectedPageAccount?.access_token);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      localStorage.setItem('meta_access', 'false');
      setMetaAccess(false);
      setLoadingAccount(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (fbPageId && fbInsightsToken) {
      FbGetInsightPages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId]);

  const FbGetInsightPages = async () => {
    try {
      setLoadingPageData(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken ?? fb_insight_token,
        page_id: fbPageId ?? fb_insight_id,
      }
      var { data, status } = await FbMetaInsightPages(payload);
      if (status === 200) {
        setSelectAccountList(data?.data);
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);
      if (error?.response?.data?.data?.error?.error_subcode === 492) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  };

  const handleSelectAccount = (item) => {
    setPageData([]);
    setSelectedPageAccount([]);
    // setAccountId(item?.id);
  }

  useEffect(() => {
    if (fbPageId && fbInsightsToken) {
      FbGetInteractions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId, selectCustomDate, selectChartStatus]);

  const FbGetInteractions = async () => {
    try {
      setLoadingInsights(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken ?? fb_insight_token,
        page_id: fbPageId ?? fb_insight_id,
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbMetaInteractions(payload);
      if (status === 200) {
        setInsightsData(data?.data);
      }
      setLoadingInsights(false);
    } catch (error) {
      setLoadingInsights(false);
    }
  };

  const handleMetaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await MetaInsightDisconnect(atob(id));
      if (status === 200) {
        setShow(false);
        setShowDisconnect(false);
        if (!showReConnect) {
          toast.success(data?.message);
        }
        ['fb_insight_token', 'fb_insight_id', 'fbpage_url']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('meta_access', 'false');
        await GetFbFlag();
        navigateApiCall(navigate);
        await DisconnectApi(id, 'facebook');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };


  const handleSetStroge = (key) => {
    ['fb_insight_token', 'fb_insight_id', 'meta_access']?.forEach(key => localStorage.removeItem(key));
    localStorage.setItem('menu_item', key)
  }
  const handleMenuItem = (key) => {
    localStorage.setItem('menu_item', key)
  }
  const GetGoogleReConnect = async () => {
    try {
      await handleMetaDestroy();
      await GetFbConnect();
    } catch (error) {

    }
  };
  return (
    <>
      {social_media_profiles === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> : <>
            {meta_access == 'false' || metaAccess == false || fb_insight_id?.length == 0 && fb_insight_token?.length == 0 ? <>
              <div className='facebook-insights'>
                <ConnectionHeader
                  color='#233DBF'
                  bgcolor='#233DBF'
                  titleLogo='Facebook'
                  handleMenuItem={handleMenuItem}
                  activeTab="facebook"
                />
              </div>
              <h5 className='mb-3'>Connections</h5>
              <div className='row'>
                <div className='col-lg-6 col-xxl-5'>
                  <ConnectionCards
                    imageSrc={require('../../../../assets/images/connections/facebook.webp')}
                    title="FB Insights"
                    btnText="Facebook"
                    role={role}
                    loadingToken={loadingToken}
                    connectAction={GetFbConnect}
                    limit_status={exitLimit}
                    limit_close={setExitLimit}
                    noPermissions={!userPermissions.includes('facebook')}
                  />
                </div>
              </div>
            </>
              : ''}
            {meta_access === 'true' && fb_insight_id?.length != 0 && fb_insight_token?.length != 0 ?
              <div className='facebook-insights'>
                <div className='title-list-block mb-2'>
                  <BreadcrumbList
                    className="mb-0"
                    pageName="Facebook"
                    color="#233DBF"
                  />
                  <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                  <ProjectSettingBtn handleShow={setCreateProject} />
                </div>
                <TopConnectHeader
                  color='#233DBF'
                  bgcolor='#233DBF'
                  titleLogo='Facebook'
                  loadingData={loadingPageData}
                  selectAccountList={selectAccountList}
                  handleStroge={handleSetStroge}
                  activeTab="facebook"
                  accountName={selectAccountList?.name}
                  accountLogo={selectAccountList?.profile_img}
                  accountFollowers={selectAccountList?.followers_count}
                  calendarComponent={
                    <FbInsightsDateRangePicker
                      callback={(start, end, _, periodvalue, selectCustomDate, periodName) => {
                        if (userPermissions.includes('facebook')) {
                          setSelectChartStatus({ periodvalue, selectCustomDate, periodName });
                          setSelectCustomDate({ start, end });
                        }
                      }}
                    />
                  }
                  disconnectBtn={
                    <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('facebook')} type="button" onClick={handleShowDisconnect}>
                      <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                    </button>
                  }
                />

                {insightsData && <LikesBox data={insightsData} postStatsData={postStatsData} loadingInsights={loadingInsights} />}
                <LikesChart data={insightsData} loading={loadingInsights} />
                {/* <LocationCharts
                  setLocationChart={setLocationChart}
                  locationChart={locationChart}
                  setLocationCountry={setLocationCountry}
                  locationCountry={locationCountry}
                  fbPageId={fbPageId}
                  fbInsightsToken={fbInsightsToken}
                  selectCustomDate={selectCustomDate}
                  selectChartStatus={selectChartStatus}
                /> */}
                <div className='row g-4 mb-4'>
                  <div className='col-xxl-8'>
                    <WeekChart data={insightsData} loading={loadingInsights} selectChartStatus={selectChartStatus} />
                  </div>
                  <div className='col-xxl-4'>
                    <ImpressionChart data={insightsData} loading={loadingInsights} />
                    {/* <div className='row g-4'>
                      <div className='col-12'>
                      <AgeChart
                        fbPageId={fbPageId}
                        fbInsightsToken={fbInsightsToken}
                        setChartData={setChartData}
                        chartData={chartData}
                      />
                      </div>
                    </div> */}
                  </div>
                </div>

                <Tabs
                  defaultActiveKey="post"
                  className="nav-tabs-custom-1 facebook-insights-tabs"
                >
                  <Tab eventKey="post" title="Post">
                    <InsightsTable
                      fbPageId={fbPageId}
                      fbInsightsToken={fbInsightsToken}
                      setPostData={setPostData}
                      postData={postData}
                      setPostStatsData={setPostStatsData}
                      selectAccountList={selectAccountList}
                      selectCustomDate={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                    />
                  </Tab>
                  <Tab eventKey="story" title={<><OverlayTrigger key="story" overlay={<Tooltip className="url-tooltip" id="tooltip">Live stories remain visible for only 24 hours after posting</Tooltip>} >
                    <span>Story</span>
                  </OverlayTrigger></>}>
                    <InsightsStoryTable
                      fbPageId={fbPageId}
                      fbInsightsToken={fbInsightsToken}
                      setStoryData={setStoryData}
                      storyData={storyData}
                      selectCustomDate={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                    />
                  </Tab>
                </Tabs>
              </div>
              : ''}
          </>
          }
          <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Connect Facebook Page</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <div className='modal-body'>
                <div className="form-group mb-3 fb-select-dropdown">
                  <label className="form-label">FB page name</label>
                  <SearchSelect
                    options={pageData || []}
                    getOptionLabel={(opt) => opt?.name}
                    getOptionValue={(opt) => opt?.name}
                    onChange={(item) => {
                      setSelectedPageAccount(item);
                    }}
                    placeholder="Select page list"
                    value={selectedPageAccount ?? ''}
                    isLoading={loadingPageData}
                    formatOptionLabel={pageData => (
                      <div className="account-page-item">
                        <span>{pageData?.name}</span>
                        <small>{pageData?.category}</small>
                      </div>
                    )}
                  />
                </div>
              </div>
              <div className='modal-footer'>
                {pageData?.length === 0 &&
                  <button className='btn btn-danger btn-sm' disabled={loadingDestroy} type="button" onClick={handleMetaDestroy}>
                    Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
                  </button>
                }
                <button className='btn btn-primary btn-sm' disabled={!selectedPageAccount || loadingAccount} type="button" onClick={() => FbStoreAccounts(selectedPageAccount)}>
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

export default FbInsights
