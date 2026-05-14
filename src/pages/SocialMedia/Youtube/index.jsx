import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import moment from 'moment'
import { YoutubeFlag, YoutubeDisconnect } from '../../../services/google-api'
import { toast } from 'react-toastify'
import { Spinner } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card'
import ConnectionCards from '../../../components/connection-card/connection-box'
import YouTubeDatePicker from './datepicker'
import { BreadcrumbList, CreateProjectBtn, errorToast, isArrayValid, navigateApiCall, ProjectSettingBtn } from '../../../helper'
import ContentTabs from './components/content'
import AudienceTab from './components/audience'
import { YoutubeAccountsList, YoutubeCallbackUrl, YoutubeConnect } from '../../../services/youtube'
import { ConnectionHeader, TopConnectHeader } from '../top-header'
import DeleteModal from '../../../components/common-modal/delete-modal'
import DisconnectApi from '../../../components/common-api'
import ReConnectModal from '../../../components/common-modal/reconnect-modal'
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../../components/project-user-modal'
const YouTubePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const { role, userPermissions } = useSelector((state) => state?.user);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(7, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [accountsData, setAccountsData] = useState('');
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const youtube_access = localStorage.getItem('youtube_access');
  const [linkedinAccess, setYoutubeAccess] = useState(youtube_access);
  const [loadingPageData, setLoadingPageData] = useState(false);
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [status, setStatus] = useState('content');
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [acccountConnect, setAcccountConnect] = useState(false);
  const [lifeTimeDate, setLifeTimeDate] = useState('');
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [showReConnect, setShowReConnect] = useState(false);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      // setShow(true);
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  const handleShowDisconnect = () => {
    setShowDisconnect(true);
  };

  useEffect(() => {
    if (id && social_media_profiles === 'true' || role === 'super_admin') {
      GetYoutubeFlag();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, social_media_profiles]);

  const GetYoutubeFlag = async () => {
    try {
      setAuthLoading(true);
      var { data, status } = await YoutubeFlag(atob(id));
      if (status === 200) {
        setYoutubeAccess(data?.data);
        localStorage.setItem('youtube_access', data?.data);
        if (data?.data == true && !gaaccess_code) {
          setAcccountConnect(true);
          await GetAccountsList();
        } else if (data?.data == false) {
          setAcccountConnect(false);
        }
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);

      errorToast(error);
    }
  };
  const GetYoutubeConnect = async () => {
    try {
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

      }
    }
  };
  useEffect(() => {
    if (gaaccess_code && atob(id)) {
      YoutubeCallback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const YoutubeCallback = async () => {
    try {
      const payload = {
        project_id: atob(id),
        code: gaaccess_code,
      }
      var { data, status } = await YoutubeCallbackUrl(payload);
      if (status === 200) {
        await GetAccountsList();
        setAcccountConnect(true);
        setYoutubeAccess(true);
        navigateApiCall(navigate);
        localStorage.setItem('youtube_access', 'true');
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const GetAccountsList = async () => {
    try {
      setLoadingPageData(true);
      var { data, status } = await YoutubeAccountsList(atob(id));
      if (status === 200) {
        setAccountsData(data?.data);
        setLifeTimeDate(data?.data?.published_at);
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);

      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  };
  const handleYoutubeDisconnect = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await YoutubeDisconnect(atob(id));
      if (status === 200) {
        setShowDisconnect(false);
        toast.success(data?.message);
        localStorage.removeItem('fbpage_url');
        setAcccountConnect(false);
        setYoutubeAccess(false);
        localStorage.setItem('youtube_access', 'false')
        await GetYoutubeFlag();
        navigateApiCall(navigate);
        await DisconnectApi(id, 'youtube');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };
  const handleReConnect = async () => {
    try {
      await handleYoutubeDisconnect();
      await GetYoutubeConnect();
    } catch (error) {

    }
  };
  const handleSetStroge = (key) => {
    localStorage.setItem('menu_item', key)
  }
  const handleMenuItem = (key) => {
    localStorage.setItem('menu_item', key)
  }

  const mainTabItems = [
    // { key: 'overview', label: 'Overview' },
    { key: 'content', label: 'Content' },
    { key: 'audience', label: 'Audience' }
  ];
  return (
    <div className='analytics-card'>
      {social_media_profiles === 'false' ? <SocilaMediaExpiredCard /> :
        authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> : <>
          {youtube_access == 'false' || linkedinAccess === false ?
            <>
              <div className='youtube-header'>
                <ConnectionHeader
                  color='#FD0100'
                  bgcolor='#DBDBDB'
                  titleLogo={<img src={require('../../../assets/images/youtube-logo.png')} alt="" />}
                  handleMenuItem={handleMenuItem}
                  activeTab="youtube"
                />
              </div>
              <h5 className='mb-3'>Connections</h5>
              <div className='row'>
                <div className='col-lg-6 col-xxl-5'>
                  <ConnectionCards
                    imageSrc={require('../../../assets/images/connections/youtube.webp')}
                    title="YouTube"
                    btnText="YouTube"
                    role={role}
                    loadingToken={loadingToken}
                    connectAction={GetYoutubeConnect}
                    limit_status={exitLimit}
                    limit_close={setExitLimit}
                    noPermissions={!userPermissions.includes('youtube')}
                  />
                </div>
              </div>
            </>
            : ''}
          {youtube_access === 'true' &&
            <>
              <div className='title-list-block mb-2'>
                <BreadcrumbList
                  className='mb-0'
                  pageName="YouTube"
                  color="#FF0000"
                />
                <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                <ProjectSettingBtn handleShow={setCreateProject} />
              </div>
              <div className='youtube-header'>
                <TopConnectHeader
                  color='#FD0100'
                  bgcolor='#DBDBDB'
                  titleLogo={<img src={require('../../../assets/images/youtube-logo.png')} alt="" />}
                  loadingData={loadingPageData}
                  selectAccountList={accountsData}
                  handleStroge={handleSetStroge}
                  activeTab="youtube"
                  accountName={accountsData?.name}
                  accountLogo={accountsData?.img_url}
                  accountFollowers={accountsData?.subscriber_count}
                  calendarComponent={
                    <YouTubeDatePicker
                      callback={(start, end) => {
                        if (userPermissions.includes('youtube')) {
                          setSelectCustomDate({ start, end });
                        }
                      }}
                      lifetime_date={lifeTimeDate}
                    />
                  }
                  disconnectBtn={
                    <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('youtube')} type="button" onClick={handleShowDisconnect}>
                      <i className="ri-shut-down-line"></i> <span>Disconnect</span>
                    </button>
                  }
                />
              </div>
              <div className='connections-wrapper'>
                <div className='link-tab-block'>
                  <ul className='link-tab-list'>
                    {isArrayValid(mainTabItems)?.map(item => (
                      <li key={item?.key} className={status === item?.key ? 'active' : ''}
                        onClick={() => {
                          setStatus(item?.key);
                        }}
                      >
                        {item?.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {status === 'content' && <ContentTabs acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} setShowReConnect={setShowReConnect} setExpireToken={setExpireToken} />}
              {status === 'audience' && <AudienceTab acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} setShowReConnect={setShowReConnect} setExpireToken={setExpireToken} />}
            </>
          }
        </>
      }
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleYoutubeDisconnect} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={expireToken?.message}
        connectAction={handleReConnect}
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
    </div>
  )
}

export default YouTubePage
