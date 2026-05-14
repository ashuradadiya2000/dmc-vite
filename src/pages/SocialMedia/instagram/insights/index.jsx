import React, { useEffect, useState } from 'react'
import LikesBox from './components/likesbox'
import LocationCharts from './components/location-chart'
import AgeChart from './components/age-chart'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import moment from 'moment'
import { InstaGetInsightAccount, InstaStoreInsightAccount, InstaInsightDisconnect, SocialFlag } from '../../../../services/google-api'
import { toast } from 'react-toastify'
import { Modal, Spinner, Tab, Tabs } from 'react-bootstrap'
import SearchSelect from '../../../../components/select';
import FbInsightsDateRangePicker from './datepicker'
import InsightsTable from './components/insights-table/insights-table'
import InsightsStoryTable from './components/insights-table/insights-story-table';
import { useSelector } from 'react-redux'
import { InstaAccountsList, InstaCallbackUrl, InstaConnect, InstaInsightPages, InstaInteractions, InstaPdfReport } from '../../../../services/instagram'
import ReachChart from './components/reach-chart'
import ContentTypeChart from './components/content-type-chart'
import TopReach from './components/top-reach'
import PostReplies from './components/post-replies'
import LikesChart from './components/likes-chart'
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card'
import ConnectionCards from '../../../../components/connection-card/connection-box'
import DeleteModal from '../../../../components/common-modal/delete-modal'
import { ConnectionHeader, TopConnectHeader } from '../../top-header'
import DisconnectApi from '../../../../components/common-api'
import ReConnectModal from '../../../../components/common-modal/reconnect-modal'
import FileSaver from 'file-saver'
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../../helper'
import ProjectSettingModal from '../../../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../../../components/project-user-modal'
const InstaInsightsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "this_month", 'selectCustomDate': false, 'periodName': "This month" });
  const defultDate = moment().startOf('month').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [selectAccountList, setSelectAccountList] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const insta_acc_id = localStorage.getItem('insta_acc_id');
  const [instaPageId, setInstaPageId] = useState('');
  const [accountsData, setAccountsData] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [ageChartData, setAgeChartData] = useState([]);
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  const [loading, setLoading] = useState(false);
  const [postData, setPostData] = useState([]);
  const [storyData, setStoryData] = useState([]);
  const [postStatsData, setPostStatsData] = useState(null);
  const instameta_access = localStorage.getItem('instameta_access');
  const [metaAccess, setMetaAccess] = useState(instameta_access);
  const [insightsData, setInsightsData] = useState([]);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [postLoading, setPostLoading] = useState(false);
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [disconnectBtn, setDisconnectBtn] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [showReConnect, setShowReConnect] = useState(false);
  const [pdfData, setPdfData] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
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

  useEffect(() => {
    if (id && social_media_profiles === 'true' || role === 'super_admin') {
      GetInstaFlag();
      if (!insta_acc_id) {
        const insta_acc_id = localStorage.getItem('insta_acc_id');
        setInstaPageId(insta_acc_id);
      }
      setPdfData((prevData) => ({
        ...prevData,
        project_id: atob(id)
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, social_media_profiles]);

  const GetInstaFlag = async () => {
    try {
      setAuthLoading(true);
      var { data, status } = await SocialFlag(atob(id));
      if (status === 200) {
        setMetaAccess(data?.data?.metaInstaStatus);
        localStorage.setItem('instameta_access', data?.data?.metaInstaStatus);
        if (data?.data?.metaInstaStatus == true) {
          await InstaGetAccounts(data?.data?.metaInstaStatus);
        }
        if (data?.data?.metaInstaStatus == false) {
          setInstaPageId('')
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);

      errorToast(error);
    }
  };
  const GetInstaConnect = async () => {
    try {
      setLoadingToken(true);
      var { data, status } = await InstaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'insta');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('ins-insights'));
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
      InstaCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const InstaCallback = async () => {
    try {
      const payload = {
        project_id: atob(id),
        code: gaaccess_code,
      }
      var { status } = await InstaCallbackUrl(payload);
      if (status === 200) {
        // toast.success(data?.message);
        await InstaAccounts();
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const InstaAccounts = async () => {
    try {
      setAccountLoading(true);
      const payload = {
        project_id: atob(id)
      }
      var { data, status } = await InstaAccountsList(payload);
      if (status === 200) {
        if (data?.data?.length > 0) {
          setAccountsData(data?.data);
        } else {
          setDisconnectBtn(true);
        }
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);
      setMetaAccess(false);
      setInstaPageId('');

      errorToast(error);
    }
  };
  const InstaGetAccounts = async (InstaStatus) => {
    try {
      var { data, status } = await InstaGetInsightAccount(atob(id));
      if (status === 200) {
        setInstaPageId(data?.data?.insta_acc_id);
        localStorage.setItem('instameta_access', 'false');
        if (data?.data?.insta_acc_id) {
          localStorage.setItem('insta_acc_id', data?.data?.insta_acc_id);
          localStorage.setItem('instameta_access', 'true');
          setMetaAccess(true);
        } else if (InstaStatus === true && data?.data?.insta_acc_id === null) {
          await InstaAccounts();
          setShow(true);
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };
  const InstaStoreAccounts = async (selectedPageAccount) => {
    setAgeChartData([]);
    setLocationChart([]);
    setLocationCountry([]);
    setPostData([]);
    setStoryData([]);
    try {
      if (selectedPageAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('insta_acc_id', selectedPageAccount?.id);
        var { data, status } = await InstaStoreInsightAccount(atob(id), formData);
        if (status === 200) {
          setShow(false);
          localStorage.setItem('instameta_access', 'true');
          setMetaAccess(true);
          setInstaPageId(selectedPageAccount?.id);
          setSelectAccountList(selectedPageAccount);
          localStorage.setItem('insta_acc_id', selectedPageAccount?.id);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      localStorage.setItem('instameta_access', 'false');
      setMetaAccess(false);
      setLoadingAccount(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    if (instaPageId) {
      InstaGetInsightPages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId]);


  const InstaGetInsightPages = async () => {
    try {
      const payload = {
        project_id: atob(id),
        account_id: instaPageId
      }
      var { data, status } = await InstaInsightPages(payload);
      if (status === 200) {
        setSelectAccountList(data?.data);
        setPdfData((prevData) => ({
          ...prevData,
          accountData: { ...data?.data },
        }));
      }
    } catch (error) {
      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
        setPostStatsData(null);
        setInsightsData([]);
        setSelectAccountList('');
        setPdfData('');
      }
    }
  };

  useEffect(() => {
    if (instaPageId) {
      InstaGetInteractions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, selectChartStatus, instaPageId]);

  const InstaGetInteractions = async () => {
    setInsightsData([])
    try {
      setLoadingInsights(true);
      const payload = {
        project_id: atob(id),
        account_id: insta_acc_id,
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaInteractions(payload);
      if (status === 200) {
        setInsightsData(data?.data);
      }
      setLoadingInsights(false);
    } catch (error) {
      setLoadingInsights(false);

    }
  };

  const handleInstaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await InstaInsightDisconnect(atob(id));
      if (status === 200) {
        setShow(false);
        setShowDisconnect(false);
        toast.success(data?.message);
        ['fbpage_url', 'insta_acc_id']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('instameta_access', 'false');
        await GetInstaFlag();
        navigateApiCall(navigate);
        await DisconnectApi(id, 'instagram');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };
  const handleSetStroge = (key) => {
    localStorage.removeItem('instameta_access');
    localStorage.setItem('menu_item', key)
  }
  const handleMenuItem = (key) => {
    localStorage.setItem('menu_item', key)
  }
  const GetGoogleReConnect = async () => {
    try {
      await handleInstaDestroy();
      await GetInstaConnect();
    } catch (error) {

    }
  };

  const handleGeneratePdf = async () => {
    try {
      if (pdfData) {
        setPdfLoading(true);
        const payload = {
          ...pdfData,
          dateRange: {
            start: moment(selectCustomDate?.start).format('YYYY-MM-DD'),
            end: moment(selectCustomDate?.end).format('YYYY-MM-DD')
          }
        };
        var { data, status } = await InstaPdfReport(payload);
        if (status === 200) {
          const blob = new Blob([data], { type: "application/pdf" });
          FileSaver.saveAs(blob, "instagram-report.pdf");
        }
      }
      setPdfLoading(false);
    } catch (error) {
      setPdfLoading(false);

      errorToast(error);
    }
  };
  return (
    <>
      {social_media_profiles === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> : <>
            {instameta_access === 'false' || metaAccess == false || insta_acc_id?.length == 0 ? <>
              <div className='ins-insights'>
                <ConnectionHeader
                  color='#E63CCA'
                  bgcolor='90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%'
                  titleLogo='Instagram'
                  handleMenuItem={handleMenuItem}
                  activeTab="instagram"
                />
              </div>
              <h5 className='mb-3'>Connections</h5>
              <div className='row'>
                <div className='col-lg-6 col-xxl-5'>
                  <ConnectionCards
                    imageSrc={require('../../../../assets/images/connections/instagram.webp')}
                    title="Instagram"
                    btnText="Instagram"
                    loadingToken={loadingToken}
                    role={role}
                    connectAction={GetInstaConnect}
                    limit_status={exitLimit}
                    limit_close={setExitLimit}
                    noPermissions={!userPermissions.includes('instagram')}
                  />
                </div>
              </div>
            </> : ''}
            {instameta_access === 'true' && insta_acc_id?.length != 0 &&
              <div className='facebook-insights ins-insights'>
                <div className='title-list-block mb-2'>
                  <BreadcrumbList
                    className="mb-0"
                    pageName="Instagram"
                    color="#A308AE"
                  />
                  <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                  <ProjectSettingBtn handleShow={setCreateProject} />
                </div>
                <TopConnectHeader
                  color='#E63CCA'
                  bgcolor='90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%'
                  titleLogo='Instagram'
                  loadingData={loadingInsights}
                  selectAccountList={selectAccountList}
                  handleStroge={handleSetStroge}
                  activeTab="instagram"
                  accountName={selectAccountList?.name}
                  accountLogo={selectAccountList?.profile_picture_url}
                  accountFollowers={selectAccountList?.followers_count}
                  calendarComponent={
                    <FbInsightsDateRangePicker
                      callback={(start, end, _, periodvalue, selectCustomDate, periodName) => {
                        if (userPermissions.includes('instagram')) {
                          setSelectChartStatus({ periodvalue, selectCustomDate, periodName });
                          setSelectCustomDate({ start, end });
                        }
                      }}
                    />
                  }
                  disconnectBtn={
                    <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('instagram')} type="button" onClick={handleShowDisconnect}>
                      <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                    </button>
                  }
                />
                {/* <div className='title-list-block'>
                  <button className="btn btn-primary btn-sm ms-auto" disabled={pdfLoading || !selectAccountList || !userPermissions.includes('instagram')} onClick={handleGeneratePdf}>
                    <i className="ri-download-line align-middle me-2"></i> Export PDF {pdfLoading && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div> */}

                {insightsData && <LikesBox data={insightsData} postStatsData={postStatsData} selectCustomDate={selectCustomDate} selectAccountList={selectAccountList} loadingInsights={loadingInsights} setPdfData={setPdfData} />}
                <LikesChart data={insightsData?.daily} loading={loadingInsights} setPdfData={setPdfData} />
                <div className='row g-3 mb-4'>
                  <div className='col-lg-12 col-xxl-8'>
                    <LocationCharts
                      setLocationChart={setLocationChart}
                      locationChart={locationChart}
                      setLocationCountry={setLocationCountry}
                      locationCountry={locationCountry}
                      instaPageId={instaPageId}
                      setAgeChartData={setAgeChartData}
                      setLoading={setLoading}
                      loadingData={loading}
                      setPdfData={setPdfData}
                    />
                    <div className='row g-3'>
                      <div className='col-xl-12'>
                        <TopReach data={postData} loading={postLoading} setPdfData={setPdfData} />
                      </div>
                      <div className='col-xl-6'>
                        <ContentTypeChart data={postData} loading={postLoading} storyData={storyData} setPdfData={setPdfData} />
                      </div>
                      <div className='col-xl-6'>
                        <ReachChart data={insightsData} loading={loadingInsights} setPdfData={setPdfData} />
                      </div>
                    </div>
                  </div>
                  <div className='col-lg-12 col-xxl-4'>
                    <AgeChart
                      data={ageChartData}
                      loadingData={loading}
                      setPdfData={setPdfData}
                    />
                    <PostReplies
                      instaPageId={instaPageId}
                      selectCustomDate={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                      setPdfData={setPdfData}
                    />
                  </div>
                </div>

                <Tabs
                  defaultActiveKey="post"
                  className="nav-tabs-custom-1 facebook-insights-tabs"
                >
                  <Tab eventKey="post" title="Post">
                    <InsightsTable
                      instaPageId={instaPageId}
                      setPostData={setPostData}
                      postData={postData}
                      setPostStatsData={setPostStatsData}
                      selectAccountList={selectAccountList}
                      selectCustomDate={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                      setPostLoading={setPostLoading}
                      setPdfData={setPdfData}
                    />
                  </Tab>
                  <Tab eventKey="story" title="Story">
                    <InsightsStoryTable
                      instaPageId={instaPageId}
                      setStoryData={setStoryData}
                      storyData={storyData}
                      selectCustomDate={selectCustomDate}
                      selectChartStatus={selectChartStatus}
                      selectAccountList={selectAccountList}
                      setPdfData={setPdfData}
                    />
                  </Tab>
                </Tabs>
              </div>
            }
          </>}
          <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Connect Instagram Page</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <div className='modal-body'>
                <div className="form-group mb-3 fb-select-dropdown">
                  <label className="form-label">Instagram page name</label>
                  <SearchSelect
                    options={accountsData || []}
                    getOptionLabel={(opt) => opt?.name}
                    getOptionValue={(opt) => opt?.id}
                    onChange={(item) => {
                      setSelectedPageAccount(item);
                    }}
                    placeholder="Select page list"
                    value={selectedPageAccount ?? ''}
                    formatOptionLabel={accountsData => (
                      <div className="account-page-item">
                        <span>{accountsData?.name}</span>
                        <small>{accountsData?.username}</small>
                      </div>
                    )}
                    isLoading={accountLoading}
                  />
                </div>
              </div>
              <div className='modal-footer'>
                {disconnectBtn &&
                  <button className='btn btn-danger btn-sm' disabled={loadingDestroy} type="button" onClick={handleInstaDestroy}>
                    Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
                  </button>
                }
                <button className='btn btn-primary btn-sm' disabled={!selectedPageAccount || loadingAccount} type="button" onClick={() => InstaStoreAccounts(selectedPageAccount)}>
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
        btnComponent={<button type="button" onClick={handleInstaDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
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

export default InstaInsightsPage
