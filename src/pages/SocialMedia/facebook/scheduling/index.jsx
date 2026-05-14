import { useEffect, useState } from 'react'
import CreatePost from './components/create-post'
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap'
import CreatePostModal from './components/create-post-modal'
import { FbMetaConnect, FbMetaInsightPages, FbMetaPages } from '../../../../services/facebook-meta'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { MetaGetInsightAccount, MetaGetScheduleTime, MetaStoreInsightAccount, MetaStoreScheduleTime, InstaGetInsightAccount, SocialFlag, InstaStoreInsightAccount, LinkedinStoreInsightAccount, LinkedinGetInsightAccount, LinkedinInsightDisconnect, MetaInsightDisconnect, InstaInsightDisconnect } from '../../../../services/google-api';
import timezones from 'timezones-list';
import { toast } from 'react-toastify';
import SearchSelect from '../../../../components/select';
import PostNotes from './components/notes'
import { useSelector } from 'react-redux'
import { InstaAccountsList, InstaCallbackUrl, InstaConnect, InstaInsightPages } from '../../../../services/instagram'
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card'
import { LinkedinAccountDetails, LinkedinAccountsList, LinkedinCallbackUrl, LinkedinConnect } from '../../../../services/linkedin'
import ConnectionCards from '../../../../components/connection-card/connection-box'
import LinkedinConnectodal from '../../linkedIn/insights/components/connect-modal'
import moment from 'moment'
import DisconnectApi from '../../../../components/common-api'
import ReConnectModal from '../../../../components/common-modal/reconnect-modal'
import usePermission from '../../../../helper/usePermission'
import { BreadcrumbList, CreateProjectBtn, errorToast, navigateApiCall, ProjectSettingBtn, safeAtob } from '../../../../helper'
import ProjectSettingModal from '../../../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../../../components/project-user-modal'
import PageTopheader from '../../../../components/connection-card/top-header'
import { SchedulingIcons } from '../../../../components/icons/icons'

const FbSchedulingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { role, userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const gaaccess_code = search.get('code');
  const meta_accountid = localStorage.getItem('meta_accountid');
  const [pageData, setPageData] = useState([]);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [instaLoadingToken, setInstaLoadingToken] = useState(false);
  const [linkedinLoadingToken, setLinkedinLoadingToken] = useState(false);
  const [selectedTimeZone, setSelectedTimeZone] = useState([]);
  const meta_access = localStorage.getItem('meta_access');
  const [metaAccess, setMetaAccess] = useState(meta_access);
  const fb_insight_id = localStorage.getItem('fb_insight_id');
  const [fbPageId, setFbPageId] = useState(fb_insight_id);
  const fb_insight_token = localStorage.getItem('fb_insight_token');
  const [fbInsightsToken, setFbInsightsToken] = useState(fb_insight_token);
  const [loadingPageData, setLoadingPageData] = useState(false);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const [accountsData, setAccountsData] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState([]);
  const [selectAccountList, setSelectAccountList] = useState('');
  const [selectInstaAccountList, setSelectInstaAccountList] = useState('');
  const [selectLinkedinAccountList, setSelectLinkedinAccountList] = useState('');
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const [show, setShow] = useState(false);
  const [showInsta, setShowInsta] = useState(false);
  const [showLinkdin, setShowLinkdin] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const [getPost, setGetPost] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [isUpdatedLinkedin, setIsUpdatedLinkedin] = useState(false);
  const [notificationList, setNotificationList] = useState('');
  const [last7DaysCount, setLast7DaysCount] = useState('');
  const [postLoading, setPostLoading] = useState(false);
  const insta_acc_id = localStorage.getItem('insta_acc_id');
  const [instaPageId, setInstaPageId] = useState(insta_acc_id);
  const linkedin_page_id = localStorage.getItem('linkedin_page_id');
  const [linkedinPageId, setLinkedinPageId] = useState(linkedin_page_id);
  const page_url = localStorage.getItem('page_url');
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const [fbExitLimit, setFbExitLimit] = useState(false);
  const [instaExitLimit, setInstaExitLimit] = useState(false);
  const [linkedinExitLimit, setLinkedinExitLimit] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);
  const [updatePost, setUpdatePost] = useState('');
  const [linkedinExpireToken, setLinkedinExpireToken] = useState('');
  const [linkedinReConnect, setLinkedinReConnect] = useState(false);
  const [fbExpireToken, setFbExpireToken] = useState('');
  const [fbReConnect, setFbReConnect] = useState(false);
  const [instaExpireToken, setInstaExpireToken] = useState('');
  const [instaReConnect, setInstaReConnect] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  const handleClosePost = () => {
    setSelectedTimeZone([]);
    setShowPost(false);
    setGetPost(false);
    setIsUpdated(false);
    setIsUpdatedLinkedin(false);
    setUpdatePost('');
    setUpdateStatus(false);
  }
  const handleShowPost = () => {
    FbGetScheduleTime();
    setShowPost(true);
    setGetPost(false);
    setIsUpdated(false);
    setIsUpdatedLinkedin(false);
    setUpdateStatus(false);
  }

  const handleSelectSlot = (item) => {
    const itemStartDate = moment(item?.start).startOf('day');
    const minDate = moment().startOf('day');
    if (itemStartDate.isSameOrAfter(minDate)) {
      FbGetScheduleTime();
      setUpdatePost(item);
      setShowPost(true);
      setUpdateStatus(false);
    }
    setGetPost(false);
    setIsUpdated(false);
    setIsUpdatedLinkedin(false);
  };

  const handleUpdatePost = (item) => {
    setUpdateStatus(true);
    FbGetScheduleTime();
    setUpdatePost(item);
    setShowPost(true);
    setGetPost(false);
    setIsUpdated(false);
    setIsUpdatedLinkedin(false);
  };

  const handleClose = () => setShow(false);
  const handleCloseInsta = () => setShowInsta(false);
  const handleCloseLinkdin = () => setShowLinkdin(false);
  const handleShowModal = (data) => {
    if (data?.label === 'facebook') {
      setShow(true);
    } else if (data?.label === 'instagram') {
      InstaAccounts();
      setShowInsta(true);
    } else if (data?.label === 'linkedin') {
      LinkedinAccounts();
      setShowLinkdin(true);
    }
  }

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      if (page_url === 'facebook') {
        setShow(true);
      } else if (page_url === 'instagram') {
        setShowInsta(true);
      } else if (page_url === 'linkedin') {
        setShowLinkdin(true);
      }
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  useEffect(() => {
    if (id && social_media_profiles === 'true') {
      GetFbFlag();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, social_media_profiles]);

  const GetFbFlag = async () => {
    try {
      var { data, status } = await SocialFlag(atob(id));
      if (status === 200) {
        if (data?.data?.metaFbStatus === false && data?.data?.metaInstaStatus === false) {
          setMetaAccess(data?.data?.metaFbStatus);
          localStorage.setItem('meta_access', data?.data?.metaFbStatus);
          setMetaAccess(data?.data?.metaInstaStatus);
          localStorage.setItem('meta_access', data?.data?.metaInstaStatus);
          setMetaAccess(data?.data?.linkedInStatus);
          localStorage.setItem('meta_access', data?.data?.linkedInStatus);
        }
        if (data?.data) {
          const { metaFbStatus, metaInstaStatus, linkedInStatus } = data?.data;
          if (metaFbStatus === false) {
            setMetaAccess(metaFbStatus);
            localStorage.setItem('meta_access', metaFbStatus);
          } else if (metaInstaStatus === false) {
            setMetaAccess(metaInstaStatus);
            localStorage.setItem('meta_access', metaInstaStatus);
          } else if (linkedInStatus === false) {
            setMetaAccess(linkedInStatus);
            localStorage.setItem('meta_access', linkedInStatus);
          }

          if (metaFbStatus) {
            setMetaAccess(metaFbStatus);
            localStorage.setItem('meta_access', metaFbStatus);
          } else if (metaInstaStatus) {
            setMetaAccess(metaInstaStatus);
            localStorage.setItem('meta_access', metaInstaStatus);
          } else if (linkedInStatus) {
            setMetaAccess(linkedInStatus);
            localStorage.setItem('meta_access', linkedInStatus);
          }

          if (metaFbStatus === true && hasPermissions(['facebook'])) {
            await FbGetAccounts();
          }
          if (metaInstaStatus === true && hasPermissions(['instagram'])) {
            await InstaGetAccounts();
          }
          if (linkedInStatus === true && hasPermissions(['linkedin'])) {
            await LinkedinGetAccounts();
          }
          if (metaFbStatus === false) {
            setFbPageId('')
            setSelectAccountList({
              icons: 'ri-facebook-fill',
              label: 'facebook',
              status: false
            })
          }
          if (metaInstaStatus === false) {
            setInstaPageId('')
            setSelectInstaAccountList({
              icons: 'ri-instagram-line',
              label: 'instagram',
              status: false
            })
          }
          if (linkedInStatus === false) {
            setLinkedinPageId('')
            setSelectLinkedinAccountList({
              icons: 'ri-linkedin-fill',
              label: 'linkedin',
              status: false
            })
          }
        }
      }
    } catch (error) {

    }
  };

  const FbGetAccounts = async () => {
    try {
      var { data, status } = await MetaGetInsightAccount(atob(id));
      if (status === 200) {
        setFbPageId(data?.data?.fb_insight_id);
        setFbInsightsToken(data?.data?.fb_insight_token);
        if (data?.data?.fb_acc_id && data?.data?.fb_acc_id?.length > 0 && data?.data?.fb_insight_id && data?.data?.fb_insight_id?.length > 0 && data?.data?.fb_insight_token && data?.data?.fb_insight_token?.length > 0) {
          localStorage.setItem('fb_insight_id', data?.data?.fb_insight_id);
          localStorage.setItem('fb_insight_token', data?.data?.fb_insight_token);
          localStorage.setItem('meta_access', 'true');
        }
        if (data?.data?.fb_insight_id?.length == 0 || data?.data?.fb_insight_id === "null" || data?.data?.fb_insight_id === null || data?.data?.fb_insight_token?.length == 0 || data?.data?.fb_insight_token === "null" || data?.data?.fb_insight_token === null) {
          setShow(true);
        }
      }
    } catch (error) {


    }
  };

  useEffect(() => {
    if (gaaccess_code && atob(id) && page_url === 'facebook') {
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

    }
  };

  const GetFbConnect = async () => {
    try {
      setLoadingToken(true);
      var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('fb-scheduling'));
        localStorage.setItem('page_url', 'facebook');
        window.location.href = data?.data;
        setLoadingToken(true);
      }
    } catch (error) {
      setLoadingToken(false);

      if (error?.response?.status === 406) {
        setFbExitLimit(true);
        setTimeout(() => {
          setLinkedinExitLimit(false);
        }, 3000);
      } else {
        errorToast(error);
      }
    }
  };

  const GetInstaConnect = async () => {
    try {
      setInstaLoadingToken(true);
      var { data, status } = await InstaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'insta');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('fb-scheduling'));
        localStorage.setItem('page_url', 'instagram');
        window.location.href = data?.data;
        setInstaLoadingToken(true);
      }
    } catch (error) {
      setInstaLoadingToken(false);

      if (error?.response?.status === 406) {
        setInstaExitLimit(true);
        setTimeout(() => {
          setLinkedinExitLimit(false);
        }, 3000);
      } else {
        errorToast(error);
      }
    }
  };

  useEffect(() => {
    if (gaaccess_code && atob(id) && page_url === 'instagram') {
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
      var { data, status } = await InstaCallbackUrl(payload);
      if (status === 200) {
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
        setAccountsData(data?.data);
        if (insta_acc_id) {
          const obj = Array.isArray(data?.data) ? data?.data?.find(item => item?.id === insta_acc_id) : null;
          // setAccountList(obj);
          setSelectedAccount(obj);
        }
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);

      errorToast(error);
    }
  };

  const FbStoreAccounts = async (selectedPageAccount) => {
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
      setLoadingAccount(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    if (fbPageId && fbInsightsToken) {
      FbGetInsightPages();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId, fbInsightsToken]);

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
        setSelectAccountList({
          ...data?.data,
          icons: 'ri-facebook-fill',
          label: 'facebook'
        });
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);

      if (error?.response?.data?.data?.error?.error_subcode === 492) {
        setSelectAccountList({
          icons: 'ri-facebook-fill',
          label: 'facebook',
          reconnect: true,
        });
        setFbExpireToken(error?.response?.data)
      }
    }
  };

  const FbStoreScheduleTime = async (selectvalue) => {
    try {
      const formData = new FormData();
      formData.append('fb_schedule_time', selectvalue?.tzCode);
      var { data, status } = await MetaStoreScheduleTime(atob(id), formData);
      if (status === 200) {
        // toast.success(data?.message);
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const FbGetScheduleTime = async () => {
    try {
      var { data, status } = await MetaGetScheduleTime(atob(id));
      if (status === 200) {
        if (data?.data?.fb_schedule_time && data?.data?.fb_schedule_time?.length > 0) {
          const obj = Array.isArray(timezones) ? timezones?.find(item => item?.tzCode === data?.data?.fb_schedule_time) : null;
          setSelectedTimeZone(obj);
        }
      }
    } catch (error) {

    }
  };
  const handleMetaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await MetaInsightDisconnect(atob(id));
      if (status === 200) {
        toast.success(data?.message);
        ['fbpage_url', 'fb_insight_id', 'fb_insight_token']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('meta_access', 'false');
        navigateApiCall(navigate);
        await DisconnectApi(id, 'facebook');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const FbReConnect = async () => {
    try {
      await handleMetaDestroy();
      await GetFbConnect();
    } catch (error) {
      console.error("error", error);
    }
  };

  const InstaStoreAccounts = async (selectedPageAccount) => {
    try {
      if (selectedPageAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('insta_acc_id', selectedPageAccount?.id);
        var { data, status } = await InstaStoreInsightAccount(atob(id), formData);
        if (status === 200) {
          toast.success(data?.message);
          localStorage.setItem('meta_access', 'true');
          setInstaPageId(selectedPageAccount?.id);
          setSelectInstaAccountList(selectedPageAccount);
          localStorage.setItem('insta_acc_id', selectedPageAccount?.id);
          setShowInsta(false);
          setShowPost(false);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      localStorage.setItem('meta_access', 'false');
      setLoadingAccount(false);

      errorToast(error);
    }
  };
  const InstaGetAccounts = async () => {
    try {
      var { data, status } = await InstaGetInsightAccount(atob(id));
      if (status === 200) {
        setInstaPageId(data?.data?.insta_acc_id);
        if (data?.data?.insta_acc_id && data?.data?.insta_acc_id?.length > 0) {
          localStorage.setItem('insta_acc_id', data?.data?.insta_acc_id);
        } else if (data?.data?.insta_acc_id === null) {
          setSelectInstaAccountList({
            icons: 'ri-instagram-line',
            label: 'instagram',
            status: true,
          })
        }
      }
    } catch (error) {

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
      setLoadingPageData(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
      }
      var { data, status } = await InstaInsightPages(payload);
      if (status === 200) {
        setSelectInstaAccountList({
          ...data?.data,
          icons: 'ri-instagram-line',
          label: 'instagram'
        });
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);

      if (error?.response?.status == 422) {
        setSelectInstaAccountList({
          icons: 'ri-instagram-line',
          label: 'instagram',
          reconnect: true,
        });
        setInstaExpireToken(error?.response?.data)
      }
    }
  };

  const GetLinkedinConnect = async () => {
    try {
      setLinkedinLoadingToken(true);
      var { data, status } = await LinkedinConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'linkedin');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('fb-scheduling'));
        localStorage.setItem('page_url', 'linkedin');
        window.location.href = data?.url;
        setLinkedinLoadingToken(true);
      }
    } catch (error) {
      setLinkedinLoadingToken(false);

      if (error?.response?.status === 406) {
        setLinkedinExitLimit(true);
        setTimeout(() => {
          setLinkedinExitLimit(false);
        }, 3000);
      } else {
        errorToast(error);
      }
    }
  };
  const InstaReConnect = async () => {
    try {
      await handleInstaDestroy();
      await GetLinkedinConnect();
    } catch (error) {
      console.error("error", error);
    }
  };
  const handleInstaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await InstaInsightDisconnect(atob(id));
      if (status === 200) {
        ['fbpage_url', 'insta_acc_id']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('instameta_access', 'false');
        navigateApiCall(navigate);
        await DisconnectApi(id, 'Instagram');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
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
        await LinkedinAccounts();
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const LinkedinAccounts = async () => {
    try {
      setAccountLoading(true);
      var { data, status } = await LinkedinAccountsList(atob(id));
      if (status === 200) {
        setAccountsData(data?.data);
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);

      errorToast(error);
    }
  };

  const LinkedinStoreAccounts = async (selectedPageAccount) => {
    try {
      if (selectedPageAccount?.id) {
        setLoadingAccount(true);
        const formData = new FormData();
        formData.append('linkedin_page_id', selectedPageAccount?.id);
        var { data, status } = await LinkedinStoreInsightAccount(atob(id), formData);
        if (status === 200) {
          setShowLinkdin(false);
          setShowPost(false);
          localStorage.setItem('meta_access', 'true');
          setLinkedinPageId(selectedPageAccount?.id);
          setSelectLinkedinAccountList(selectedPageAccount);
          localStorage.setItem('linkedin_page_id', selectedPageAccount?.id);
          toast.success(data?.message);
          navigateApiCall(navigate);
        }
      }
      setLoadingAccount(false);
    } catch (error) {
      localStorage.setItem('meta_access', 'false');
      setLoadingAccount(false);

      errorToast(error);
    }
  };

  const LinkedinGetAccounts = async () => {
    try {
      var { data, status } = await LinkedinGetInsightAccount(atob(id));
      if (status === 200) {
        setLinkedinPageId(data?.data?.linkedin_page_id);
        if (data?.data?.linkedin_page_id && data?.data?.linkedin_page_id?.length > 0) {
          localStorage.setItem('linkedin_page_id', data?.data?.linkedin_page_id);
        } else if (data?.data?.linkedin_page_id === null) {
          setSelectLinkedinAccountList({
            icons: 'ri-linkedin-fill',
            label: 'linkedin',
            status: true,
          })
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  useEffect(() => {
    if (linkedinPageId) {
      LinkedinGetAccountList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedinPageId]);

  const LinkedinGetAccountList = async () => {
    try {
      setLoadingPageData(true);
      var { data, status } = await LinkedinAccountDetails(atob(id), linkedinPageId);
      if (status === 200) {
        setSelectLinkedinAccountList({
          ...data?.data,
          icons: 'ri-linkedin-fill',
          label: 'linkedin'
        });
      }
      setLoadingPageData(false);
    } catch (error) {
      setLoadingPageData(false);

      if (error?.response?.status == 422) {
        setSelectLinkedinAccountList({
          icons: 'ri-linkedin-fill',
          label: 'linkedin',
          reconnect: true,
        });
        setLinkedinExpireToken(error?.response?.data)
      }
    }
  };

  const handleLinkedinDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await LinkedinInsightDisconnect(atob(id));
      if (status === 200) {
        ['fbpage_url', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('linkedin_access', 'false');
        navigateApiCall(navigate);
        await DisconnectApi(id, 'linkedin');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const GetLinkedinReConnect = async () => {
    try {
      await handleLinkedinDestroy();
      await GetLinkedinConnect();
    } catch (error) {
      console.error("error", error);
    }
  };
  const project_title = safeAtob(localStorage.getItem('project_title'));
  const project_name = atob(localStorage.getItem('project_name'));

  return (
    <>
      {social_media_profiles === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          <div className='scheduling-block analytics-card'>
            <>
              <div className='title-list-block mb-2'>
                <BreadcrumbList
                  className="mb-0"
                  pageName="Scheduling"
                  color="#FFAC6D"
                />
                <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                <ProjectSettingBtn handleShow={setCreateProject} />
              </div>
              <PageTopheader
                urlName={project_title}
                projectName={project_name}
                bgColor="#F1A334"
                pageName={<h5><strong>Scheduling</strong></h5>}
                iconName={<SchedulingIcons />}
              />
              <div className='row mb-4 g-4'>
                <div className='col-md-6 col-lg-4'>
                  <div className='card'>
                    <div className='title-text'>
                      <h6 className='mb-0'>NOTIFICATIONS</h6>
                    </div>
                    <div className='card-body'>
                      <ul className='decimal-list'>
                        {postLoading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> : notificationList ? <li className='text-danger'>{notificationList}</li> : ''}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className='col-md-6 col-lg-4'>
                  <div className='card'>
                    <div className='title-text'>
                      <h6 className='mb-0'>PUBLISHED Post In Last 7 Days</h6>
                    </div>
                    <div className='card-body publish-block'>
                      {postLoading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> : <div className='publish-count'>{last7DaysCount}</div>}
                    </div>
                  </div>
                </div>
                <div className='col-md-6 col-lg-4'>
                  <PostNotes />
                </div>
              </div>
              <div className='createpost-block card mb-0'>
                <div className='card-body'>
                  <div className='title-list-block'>
                    {hasPermissions(['planner']) ?
                      <button className='btn btn-primary btn-sm' onClick={handleShowPost}><i className="ri-add-circle-fill me-1 font-size-16"></i>Create Post</button> :
                      <OverlayTrigger
                        key="tooltip"
                        overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Connect Your admin to Permissions the Social Media</Tooltip>}
                      >
                        <button className="btn btn-primary btn-sm">
                          <i className="ri-add-circle-fill me-1 font-size-16"></i>Create Post
                        </button>
                      </OverlayTrigger>
                    }
                  </div>
                  <CreatePost
                    getPost={getPost}
                    isUpdatedLinkedin={isUpdatedLinkedin}
                    setNotificationList={setNotificationList}
                    setLast7DaysCount={setLast7DaysCount}
                    fbInsightsToken={fbInsightsToken}
                    fbPageId={fbPageId}
                    instaPageId={instaPageId}
                    linkedinPageId={linkedinPageId}
                    setPostLoading={setPostLoading}
                    isUpdated={isUpdated}
                    selectInstaAccountList={selectInstaAccountList}
                    selectLinkedinAccountList={selectLinkedinAccountList}
                    selectFbAccountList={selectAccountList}
                    handleSelectSlot={handleSelectSlot}
                    metaAccess={metaAccess}
                    handleUpdatePost={handleUpdatePost}
                  />
                </div>
              </div>
            </>
          </div>
          <Modal className='scheduling-modal' show={showPost} onHide={handleClosePost} centered keyboard={false} size={'xl'} backdrop="static">
            <div className="modal-header ghead">
              <h5 className="modal-title">CREATE NEW POST</h5>
              <button type="button" className="btn-close" onClick={handleClosePost}></button>
            </div>
            <div className='modal-body'>
              {meta_access == 'false' ?
                <>
                  <div className='row scheduling-connections g-3'>
                    {hasPermissions(['facebook']) && <div className='col-md-6 col-lg-4'>
                      <ConnectionCards
                        imageSrc={require('../../../../assets/images/connections/facebook.webp')}
                        title="FB scheduling"
                        btnText="Facebook"
                        loadingToken={loadingToken}
                        connectAction={GetFbConnect}
                        role={role}
                        limit_status={fbExitLimit}
                        limit_close={setFbExitLimit}
                        noPermissions={!userPermissions.includes('facebook')}
                      />
                    </div>}
                    {hasPermissions(['instagram']) && <div className='col-md-6 col-lg-4'>
                      <ConnectionCards
                        imageSrc={require('../../../../assets/images/connections/instagram.webp')}
                        title="Instagram scheduling"
                        btnText="Instagram"
                        loadingToken={instaLoadingToken}
                        connectAction={GetInstaConnect}
                        role={role}
                        limit_status={instaExitLimit}
                        limit_close={setInstaExitLimit}
                        noPermissions={!userPermissions.includes('instagram')}
                      />
                    </div>}
                    {hasPermissions(['linkedin']) &&
                      <div className='col-md-6 col-lg-4'>
                        <ConnectionCards
                          imageSrc={require('../../../../assets/images/connections/linkedin.webp')}
                          title="Linkedin scheduling"
                          btnText="Linkedin"
                          loadingToken={linkedinLoadingToken}
                          connectAction={GetLinkedinConnect}
                          role={role}
                          limit_status={linkedinExitLimit}
                          limit_close={setLinkedinExitLimit}
                          noPermissions={!userPermissions.includes('linkedin')}
                        />
                      </div>}
                  </div>
                </>
                :
                <CreatePostModal
                  setShowPost={setShowPost}
                  FbStoreScheduleTime={FbStoreScheduleTime}
                  selectedTimeZone={selectedTimeZone}
                  setSelectedTimeZone={setSelectedTimeZone}
                  selectAccountList={selectAccountList}
                  setGetPost={setGetPost}
                  setIsUpdated={setIsUpdated}
                  setIsUpdatedLinkedin={setIsUpdatedLinkedin}
                  selectInstaAccountList={selectInstaAccountList}
                  selectLinkedinAccountList={selectLinkedinAccountList}
                  GetFbConnect={GetFbConnect}
                  GetInstaConnect={GetInstaConnect}
                  GetLinkedinConnect={GetLinkedinConnect}
                  loadingToken={loadingToken}
                  linkedinLoadingToken={linkedinLoadingToken}
                  instaLoadingToken={instaLoadingToken}
                  fbExitLimit={fbExitLimit}
                  instaExitLimit={instaExitLimit}
                  linkedinExitLimit={linkedinExitLimit}
                  setFbExitLimit={setFbExitLimit}
                  setInstaExitLimit={setInstaExitLimit}
                  setLinkedinExitLimit={setLinkedinExitLimit}
                  handleShowModal={handleShowModal}
                  updatePost={updatePost}
                  setLinkedinReConnect={setLinkedinReConnect}
                  setFbReConnect={setFbReConnect}
                  setInstaReConnect={setInstaReConnect}
                  updateStatus={updateStatus}
                  setUpdateStatus={setUpdateStatus}
                />
              }
            </div>
          </Modal>
          <Modal show={show} backdropClassName="backdrop-overly" onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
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
                    isDisabled={!selectedAccount}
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
                <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
                <button className='btn btn-primary btn-sm' disabled={!selectedPageAccount || loadingAccount} type="button" onClick={() => FbStoreAccounts(selectedPageAccount)}>
                  Connect {loadingAccount && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
            </>
          </Modal>
          <Modal show={showInsta} backdropClassName="backdrop-overly" onHide={handleCloseInsta} size={'md'} keyboard={false} backdrop="static" centered>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title">Connect Instagram Page</h5>
                <button type="button" className="btn-close" onClick={handleCloseInsta}></button>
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
                <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleCloseInsta}> Cancel </button>
                <button className='btn btn-primary btn-sm' disabled={!selectedPageAccount || loadingAccount} type="button" onClick={() => InstaStoreAccounts(selectedPageAccount)}>
                  Connect {loadingAccount && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
            </>
          </Modal>
          <LinkedinConnectodal
            show={showLinkdin}
            handleClose={handleCloseLinkdin}
            accountsData={accountsData}
            setSelectedPageAccount={setSelectedPageAccount}
            selectedPageAccount={selectedPageAccount}
            loadingAccount={loadingAccount}
            LinkedinStoreAccounts={LinkedinStoreAccounts}
            loadingDestroy={loadingDestroy}
            accountLoading={accountLoading}
          />
        </>
      }
      <ReConnectModal
        show={linkedinReConnect}
        onHide={setLinkedinReConnect}
        contentText={linkedinExpireToken?.message}
        connectAction={GetLinkedinReConnect}
        loadingToken={loadingDestroy || linkedinLoadingToken}
      />
      <ReConnectModal
        show={fbReConnect}
        onHide={setFbReConnect}
        contentText={fbExpireToken?.message}
        connectAction={FbReConnect}
        loadingToken={loadingDestroy || loadingToken}
      />
      <ReConnectModal
        show={instaReConnect}
        onHide={setInstaReConnect}
        contentText={instaExpireToken?.message}
        connectAction={InstaReConnect}
        loadingToken={loadingDestroy || instaLoadingToken}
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
export default FbSchedulingPage
