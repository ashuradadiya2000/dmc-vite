import React, { useEffect, useState } from 'react'
import LikesBox from './components/likesbox'
import LocationCharts from './components/location-chart'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import moment from 'moment'
import { LinkedinGetInsightAccount, LinkedinStoreInsightAccount, LinkedinInsightDisconnect, LinkedinFlag } from '../../../../services/google-api'
import { toast } from 'react-toastify'
import { Spinner } from 'react-bootstrap'
import InsightsTable from './components/insights-table/insights-table'
import LikesChart from './components/likes-chart'
import { LinkedinAccountDetails, LinkedinAccountsList, LinkedinInteractions, InsightsPage, InsightsPostData, LinkedinConnect, LinkedinCallbackUrl, LinkedinPdfReport } from '../../../../services/linkedin'
import DeviceCharts from './components/device-chart'
import MetricsCharts from './components/visitor-metrics-chart'
import { useSelector } from 'react-redux'
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card'
import ConnectionCards from '../../../../components/connection-card/connection-box'
import LinkedinConnectModal from './components/connect-modal'
import DeleteModal from '../../../../components/common-modal/delete-modal'
import { ConnectionHeader, TopConnectHeader } from '../../top-header'
import LinkedInDateRangePicker from './datepicker'
import DisconnectApi from '../../../../components/common-api'
import ReConnectModal from '../../../../components/common-modal/reconnect-modal'
import FileSaver from "file-saver";
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn } from '../../../../helper'
import ProjectSettingModal from '../../../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../../../components/project-user-modal'

const LinkedInInsightsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(30, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [selectAccountList, setSelectAccountList] = useState('');
  const [show, setShow] = useState(false);
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const [linkedinPageId, setLinkedinPageId] = useState('');
  const [accountsData, setAccountsData] = useState([]);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  const [loading, setLoading] = useState(false);
  const [postData, setPostData] = useState([]);
  const linkedin_access = localStorage.getItem('linkedin_access');
  const [linkedinAccess, setLinkedinAccess] = useState(linkedin_access);
  const [insightsData, setInsightsData] = useState('');
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [insightsList, setInsightsList] = useState('');
  const [insightsPostList, setInsightsPostList] = useState('');
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [showReConnect, setShowReConnect] = useState(false);
  const [pdfData, setPdfData] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const project_id = localStorage.getItem('project_name');
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  const handleShowDisconnect = () => {
    setExpireToken('')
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
    if (social_media_profiles === 'true' || role === 'super_admin') {
      GetLinkedinFlag();
      setPdfData((prevData) => ({
        ...prevData,
        dateRange: { ...selectCustomDate },
        project_id: atob(id)
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, social_media_profiles]);

  const GetLinkedinFlag = async () => {
    try {
      setAuthLoading(true);
      var { data, status } = await LinkedinFlag(atob(id) ?? atob(project_id));
      if (status === 200) {
        setLinkedinAccess(data?.data);
        localStorage.setItem('linkedin_access', data?.data);
        if (data?.data == true) {
          await LinkedinGetAccounts(data?.data);
        }
        if (data?.data == false) {
          setLinkedinPageId('')
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);

      errorToast(error);
    }
  };

  const GetLinkedinConnect = async () => {
    try {
      setLoadingToken(true);
      var { data, status } = await LinkedinConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'linkedin');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('linkedin-insights'));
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
    if (gaaccess_code && atob(id)) {
      LinkedinCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const LinkedinCallback = async () => {
    try {
      const payload = {
        project_id: atob(id),
        code: gaaccess_code,
      }
      var { data, status } = await LinkedinCallbackUrl(payload);
      if (status === 200) {
        // toast.success(data?.message);
        await GetAccountsList();
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const GetAccountsList = async () => {
    try {
      setAccountLoading(true);
      var { data, status } = await LinkedinAccountsList(atob(id));
      if (status === 200) {
        setAccountsData(data?.data);
        setLinkedinAccess(false);
        setLinkedinPageId('');
      }
      setAccountLoading(false);
    } catch (error) {
      setLinkedinAccess(false);
      setLinkedinPageId('');
      setAccountLoading(false);
      //
    }
  };

  const LinkedinGetAccounts = async (linkedinStatus) => {
    try {
      var { data, status } = await LinkedinGetInsightAccount(atob(id));
      if (status === 200) {
        setLinkedinPageId(data?.data?.linkedin_page_id);
        localStorage.setItem('linkedin_access', 'false');
        if (data?.data?.linkedin_page_id === null && linkedinStatus === true) {
          await GetAccountsList();
          setShow(true);
        } else if (data?.data?.linkedin_page_id && data?.data?.linkedin_page_id?.length > 0) {
          localStorage.setItem('linkedin_page_id', data?.data?.linkedin_page_id);
          localStorage.setItem('linkedin_access', 'true');
        }
      }
    } catch (error) {


    }
  };

  const LinkedinStoreAccounts = async (selectedPageAccount) => {
    setLocationChart([]);
    setLocationCountry([]);
    setPostData([]);
    try {
      if (selectedPageAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('linkedin_page_id', selectedPageAccount?.id);
        var { data, status } = await LinkedinStoreInsightAccount(atob(id), formData);
        if (status === 200) {
          setShow(false);
          setLinkedinAccess(true);
          localStorage.setItem('linkedin_access', 'true');
          setLinkedinPageId(selectedPageAccount?.id);
          setSelectAccountList(selectedPageAccount);
          localStorage.setItem('linkedin_page_id', selectedPageAccount?.id);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      setLinkedinAccess(false);
      localStorage.setItem('linkedin_access', 'false');
      setLoadingAccount(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    if (linkedinPageId) {
      LinkedinGetAccount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedinPageId]);

  const LinkedinGetAccount = async () => {
    try {
      var { data, status } = await LinkedinAccountDetails(atob(id), linkedinPageId);
      if (status === 200) {
        setSelectAccountList(data?.data);
        setPdfData((prevData) => ({
          ...prevData,
          accountData: { ...prevData?.accountData, ...data?.data },
        }));
      }
    } catch (error) {
      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);

        setPdfData('');
      }
    }
  };

  useEffect(() => {
    if (linkedinPageId) {
      LinkedinGetInteractions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, linkedinPageId]);

  const LinkedinGetInteractions = async () => {
    try {
      setLoadingInsights(true);
      var { data, status } = await LinkedinInteractions(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), linkedinPageId);
      if (status === 200) {
        setInsightsData(data?.data);
      }
      setLoadingInsights(false);
    } catch (error) {
      setLoadingInsights(false);

      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
        setInsightsData('');
      }
    }
  };

  useEffect(() => {
    if (linkedinPageId) {
      InsightsPageList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, linkedinPageId]);

  const InsightsPageList = async () => {
    try {
      setLoading(true);
      var { data, status } = await InsightsPage(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), linkedinPageId);
      if (status === 200) {
        setInsightsList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (linkedinPageId) {
      InsightsPostList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, linkedinPageId]);

  const InsightsPostList = async () => {
    try {
      var { data, status } = await InsightsPostData(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), linkedinPageId);
      if (status === 200) {
        const dataList = data?.data && Object.entries(data?.data)?.map(([timestamp, values]) => {
          return {
            timestamp,
            ...values
          };
        });
        setInsightsPostList(dataList);
      }
    } catch (error) {

    }
  }
  const handleLinkedinDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await LinkedinInsightDisconnect(atob(id));
      if (status === 200) {
        setShowDisconnect(false);
        if (!showReConnect) {
          toast.success(data?.message);
        }
        ['fbpage_url', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
        setLinkedinAccess(false);
        localStorage.setItem('linkedin_access', 'false');
        await GetLinkedinFlag();
        navigateApiCall(navigate);
        setShow(false);
        await DisconnectApi(id, 'linkedin');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const handleSetStroge = (key) => {
    localStorage.removeItem('linkedin_access');
    localStorage.setItem('menu_item', key)
  }

  const handleMenuItem = (key) => {
    localStorage.setItem('menu_item', key)
  }
  const GetGoogleReConnect = async () => {
    try {
      await handleLinkedinDestroy();
      await GetLinkedinConnect();
    } catch (error) {

    }
  };

  const handleGeneratePdf = async () => {
    try {
      if (pdfData) {
        setPdfLoading(true);
        const payload = { ...pdfData }
        var { data, status } = await LinkedinPdfReport(payload);
        if (status === 200) {
          const blob = new Blob([data], { type: "application/pdf" });
          FileSaver.saveAs(blob, "linkedin-report.pdf");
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
            {(linkedin_access == 'false' || linkedinAccess === false) && linkedinPageId?.length == 0 ?
              <>
                <ConnectionHeader
                  color='#007BB6'
                  bgcolor='#007BB6'
                  titleLogo='LinkedIn'
                  handleMenuItem={handleMenuItem}
                  activeTab="linkedin"
                />
                <h5 className='mb-3'>Connections</h5>
                <div className='row'>
                  <div className='col-lg-6 col-xxl-5'>
                    <ConnectionCards
                      imageSrc={require('../../../../assets/images/connections/linkedin.webp')}
                      title="Linkedin"
                      btnText="Linkedin"
                      role={role}
                      loadingToken={loadingToken}
                      connectAction={GetLinkedinConnect}
                      limit_status={exitLimit}
                      limit_close={setExitLimit}
                      noPermissions={!userPermissions.includes('linkedin')}
                    />
                  </div>
                </div>
              </>
              : ''}
            {(linkedin_access === 'true' || linkedinAccess === true) && linkedinPageId?.length != 0 ?
              <div className='facebook-insights'>
                <div className='title-list-block mb-2'>
                  <BreadcrumbList
                    className="mb-0"
                    pageName="LinkedIn"
                    color="#007BB6"
                  />
                  <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                  <ProjectSettingBtn handleShow={setCreateProject} />
                </div>
                <TopConnectHeader
                  color='#007BB6'
                  bgcolor='#007BB6'
                  titleLogo={<>Linked<img src={require('../../../../assets/images/social-media-icons/linkedine-white.png')} className='ms-1' alt="" /></>}
                  loadingData={loadingInsights}
                  selectAccountList={selectAccountList}
                  handleStroge={handleSetStroge}
                  activeTab="linkedin"
                  accountName={selectAccountList?.name}
                  accountLogo={selectAccountList?.logo}
                  accountFollowers={selectAccountList?.followers}
                  calendarComponent={
                    <LinkedInDateRangePicker
                      callback={(start, end,) => {
                        if (userPermissions.includes('linkedin')) {
                          setSelectCustomDate({ start, end });
                        }
                      }}
                    />
                  }
                  disconnectBtn={
                    <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('linkedin')} type="button" onClick={handleShowDisconnect}>
                      <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                    </button>
                  }
                />
                {/* <div className='title-list-block'>
                  <button className="btn btn-primary btn-sm ms-auto" disabled={pdfLoading || !selectAccountList || !userPermissions.includes('linkedin')} onClick={handleGeneratePdf}>
                    <i className="ri-download-line align-middle me-2"></i> Export PDF {pdfLoading && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div> */}
                <LikesBox data={insightsData} loadingInsights={loadingInsights} insightsPostList={insightsPostList} setPdfData={setPdfData} />
                <LikesChart data={insightsData} loading={loadingInsights} insightsPostList={insightsPostList} setPdfData={setPdfData} />
                <div className='row g-4 mb-4'>
                  <div className='col-md-6'>
                    <LocationCharts
                      dataList={insightsList}
                      setLocationChart={setLocationChart}
                      locationChart={locationChart}
                      setLocationCountry={setLocationCountry}
                      locationCountry={locationCountry}
                      loadingData={loading}
                      setPdfData={setPdfData}
                    />
                  </div>
                  <div className='col-md-6'>
                    <DeviceCharts
                      dataList={insightsList}
                      loadingData={loading}
                      setPdfData={setPdfData}
                    />
                  </div>
                  <div className='col-12'>
                    <MetricsCharts
                      dataList={insightsList}
                      loadingData={loading}
                      setPdfData={setPdfData}
                    />
                  </div>
                </div>
                <InsightsTable
                  linkedinPageId={linkedinPageId}
                  setPostData={setPostData}
                  postData={postData}
                  selectAccountList={selectAccountList}
                />
              </div>
              : ''}
          </>}
          <LinkedinConnectModal
            show={show}
            handleClose={handleClose}
            accountsData={accountsData}
            setSelectedPageAccount={setSelectedPageAccount}
            selectedPageAccount={selectedPageAccount}
            loadingAccount={loadingAccount}
            LinkedinStoreAccounts={LinkedinStoreAccounts}
            loadingDestroy={loadingDestroy}
            handleLinkedinDestroy={handleLinkedinDestroy}
            accountLoading={accountLoading}
          />
        </>
      }
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleLinkedinDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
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

export default LinkedInInsightsPage
