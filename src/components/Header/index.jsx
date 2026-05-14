import { useEffect, useRef, useState } from 'react';
import DefultAvatar from '../../assets/images/default-avatar.png';
import SiteLogo from '../../assets/images/site-logo.jpg';
import LogoSvg from '../logo';
import { clearLoginData } from '../../redux/actions/userAction';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import SearchSelect from '../select';
import { getAllProjectList, ProjectAllConnection } from '../../services/projects';
import { profileDetail } from '../../services/profile';
import { IP_LOCATION, PROJECT_LIST, SAVE_DATE_INFO, SAVE_LOCATION_INFO, SAVE_USER_INFO, USER_TYPE, } from '../../redux/constants/actionTypes';
import { checkFeatureExpiry, CheckSubscription, clearLocalStorageItems, ConnectionFlags, errorToast, getFaviconUrl, ImagePath, isArrayValid, isObjectUndefined, menuLocalStorageset, normalizeText, PermissionsList, safeAtob, safeBtoa, TooltipLink } from '../../helper';
import { authStorage } from '../../helper/auth';
import { userLogout } from '../../services/user';
import ConnectionIcon from "../../assets/images/connection.png";
import NotesIcon from "../../assets/images/agency-icons/attach-file.png";
import InstagramIcon from "../../assets/images/instagram-menu.png";
import { Collapse } from 'react-bootstrap';
import useMediaQuery from '../../helper/useMediaQuery';
import { AnalyticsIcons, AuditIcons, GoogleAdsIcons, FBMetaAdsIcons, RankingIcons, GoogleConsoleIcons, PlansPricingIcons, BacklinksLinkIcons, SocialMediaIcons, AllProjectIcons, PowerIcons, WebsiteAuditIcons, KeywordRankingIcons, OnpagesIcons, GSCMenuIcons, BacklinkIcons, FacebookIcons, LinkedinIcons, PlanningIcons, DMCLogo, SearchIcons, CaptainIcons, SettingsIcons, YouTubeIcons, CompetitiveIcons, KingCrownIcon, ReportsIcons, EditProFileIcon, PlansIcon, BillingsIcon, TeamUsersIcon, HelpCentreIcon, LogOutIcon, MailNotificationsIcon, GoogleAnalyticsIcons, GoogleAdsBigIcons, MetaAdsBigIcons, NotesIcons, NotesBigsIcons, ConnectionsIcons, InquiryIcons, ApiIcons, InquiryBigIcons } from '../icons/icons';
import { ProjectSelectInput, ProjectHoverItems } from './project-dropdown';
import PlanServicesPage from './plan-limit';
import usePermission from '../../helper/usePermission';
import axios from 'axios';

export default function HeaderNavbar() {
  let { id, plan_id } = useParams();
  const isMobile = useMediaQuery(993);
  const navigate = useNavigate();
  const location = useLocation();
  const toggle_menu = localStorage.getItem("toggle_menu");
  const [toggle, setToggle] = useState(localStorage.getItem("toggle_menu") === "false");
  const [project, setProject] = useState([]);
  const [disable, setDisable] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const dispatch = useDispatch();
  const { token, role, userPermissions, redirectPId } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [profileDetails, setProfileDetails] = useState();
  const { expired, varified } = CheckSubscription();
  const search = new URLSearchParams(location.search);
  const [projectData, setProjectData] = useState(false);
  const menu_item = localStorage.getItem('menu_item')
  const [searchValue, setSearchValue] = useState("");
  const [selectProjectShow, setSelectProjectShow] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0 });
  const dropdownRef = useRef(null);
  const menu_hover = localStorage.getItem("menu_hover")
  const signup_email = localStorage.getItem('signup_email');
  const signup_new = localStorage.getItem('signup_new');
  const [planLimit, setPlanLimit] = useState(false);
  const [openCollapse, setOpenCollapse] = useState([]);
  const ip_location = localStorage.getItem('ip_location');
  const table_name = localStorage.getItem('table_name');

  useEffect(() => {
    if (!ip_location) {
      getIpLocationInfo()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ip_location]);

  const getIpLocationInfo = async () => {
    try {
      const { data, status } = await axios.get('https://ipapi.co/json/');
      if (status === 200) {
        dispatch({ type: IP_LOCATION, payload: data });
        localStorage.setItem("ip_location", true);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    if (isMobile) {
      localStorage.removeItem('toggle_menu');
      localStorage.removeItem("menu_hover")
    } else {
      localStorage.setItem('toggle_menu', !toggle);
      if (!toggle) {
        localStorage.setItem("menu_hover", true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggle]);

  useEffect(() => {
    if (isMobile) {
      setToggle(true);
      localStorage.removeItem('toggle_menu');
      localStorage.removeItem("menu_hover")
    } else {
      setToggle(localStorage.getItem("toggle_menu") === "false")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  const handleToggleMenu = () => {
    setToggle(!toggle);
    if (!toggle) {
      localStorage.removeItem("menu_hover")
    } else {
      localStorage.setItem("menu_hover", true);
    }
  };

  useEffect(() => {
    if (userInfo) {
      setProfileDetails(userInfo);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'))?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '');
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

  useEffect(() => {
    if (token !== "null" || token !== null || role === 'cms') {
      getUserProfileInfoHeader();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (search.get('checkuser') === '1') {
      getUserProfileInfoHeader();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (search.get('checkproject') === '1') {
      getAllProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (expired && varified && userInfo?.is_active == 1 && !['cms', 'cms_sub_user'].includes(role) && window.location.pathname !== `/chatbot-ai`) {
      getAllProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified]);

  useEffect(() => {
    const isValid = (value) => value !== null && value !== undefined && value !== "null";

    if (isValid(selectedProject?.is_seo_available)) {
      localStorage.setItem('seo_available', selectedProject.is_seo_available);
    }

    if (isValid(selectedProject?.seo_status)) {
      localStorage.setItem('seo_audit_available', selectedProject.seo_status);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  const handleLogout = async () => {
    dispatch(clearLoginData());
    let keysToKeep = ['cookie-expires', 'persist:root'];
    let allKeys = Object.keys(localStorage);
    let keysToRemove = allKeys?.filter(key => !keysToKeep.includes(key));
    keysToRemove.forEach(function (key) {
      localStorage.removeItem(key);
    });
    try {
      const { data, status } = await userLogout();
      if (status === 200) {
        toast.success(data?.message || 'Logout successfully');
        authStorage.deleteAuthDetails();
        document.cookie = `tokenDMCockpit=null;expires=Thu, 01 Jan 1970 00:00:01 GMT;domain=.dmcockpit.com;path=/;`;
        if (role === 'cms' || role === 'cms_sub_user') {
          navigate('/cms/login');
        } else {
          navigate('/login');
        }
      }
    } catch (error) {
      navigate('/');
      errorToast(error);
    }
  };

  const getAllProject = async () => {
    try {
      const { data, status } = await getAllProjectList();
      if (status === 200) {
        const projects = data?.data || [];
        setProject(projects);

        // ✅ Redux dispatch with safe mapping
        if (projects?.length > 0) {
          const arrList = isArrayValid(projects)?.map(item => ({
            project_id: item?.id,
            ...item,
          }));
          dispatch({ type: PROJECT_LIST, payload: arrList });
        }

        // ✅ Decode project id safely
        const projectId = id ? atob(id) : null;
        const selectedProject = projects?.find(el => el?.id == projectId) || null;

        setSelectedProject(selectedProject);

        if (selectedProject) {
          setToggle(true);
          localStorage.setItem("toggle_menu", "true");
        }

        // ✅ Menu setup
        menuLocalStorageset();
        const menuActive = JSON.parse(localStorage.getItem("menu_active")) || [];
        setOpenCollapse(menuActive);

        // ✅ Handle client role with redirect
        if (role === "client" && redirectPId) {
          const redirectProject = projects.find(el => el?.id == redirectPId);
          if (redirectProject) {
            localStorage.setItem("project_name", btoa(redirectProject.url));
            localStorage.setItem("table_name", btoa(redirectProject.id));
            localStorage.setItem("project_title", btoa(redirectProject.title));
          }
        }
      }
    } catch (error) {
      // console.error("Error fetching projects:", error);
    }
  };

  const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));

  const handleChangeProject = (obj) => {
    setSelectedProject(obj);
    setSelectProjectShow(false);
    setSearchValue('');
    setHoveredItem(null);
    if (id && atob(id) === obj?.id) {
      return;
    }
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false } });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null } });
      localStorage.setItem('project_name', btoa(obj?.url));
      localStorage.setItem('table_name', btoa(obj?.id));
      localStorage.setItem('project_title', safeBtoa(obj?.title));
      menuLocalStorageset();
      localStorage.setItem('chart_active', 'average');
      localStorage.setItem('seo_available', obj?.is_seo_available);
      localStorage.setItem('seo_audit_available', obj?.seo_status);
      if (obj?.is_seo_available == 1) {
        const crawl_limit = [{ value: obj?.seo_crawl_limit, label: obj?.seo_crawl_limit }];
        localStorage.setItem("selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("selected_limit");
      }
      if (obj?.seo_status == 1) {
        const crawl_limit = [{ value: obj?.seo_limit, label: obj?.seo_limit }];
        localStorage.setItem("audit_selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("audit_selected_limit");
      }
      clearLocalStorageItems();
      if (hasValidPermission) {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      } else {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      }
    } else {
      localStorage.setItem('table_name', btoa(obj?.id));
      localStorage.setItem('project_title', safeBtoa(obj?.title));
      localStorage.removeItem('project_name');
      localStorage.setItem('project_url', false);
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const [connectionToken, setConnectionToken] = useState("");
  const [connectionLoading, setConnectionLoading] = useState(false);

  useEffect(() => {
    if (selectedProject?.id === atob(table_name)) {
      FetchAllConnection(selectedProject?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject?.id]);

  useEffect(() => {
    if (search.get('checkconnectionflag') === '1') {
      setTimeout(() => {
        FetchAllConnection(atob(table_name));
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const FetchAllConnection = async (project_id) => {
    try {
      setConnectionLoading(true);
      const { data, status } = await ProjectAllConnection(project_id);
      if (status === 200) {
        setConnectionToken(data?.data);
      }
      setConnectionLoading(false);
    } catch (error) {
      setConnectionLoading(false);
    }
  };

  useEffect(() => {
    const path = window.location.pathname;
    const table_Id = id ? atob(id) : '';

    if (project?.length) {
      table_Id ? getAllProject() : setSelectedProject(null);
    } else {
      setSelectedProject(null);
    }

    if (path !== `/project/${btoa(id)}/on-page-seo`) {
      localStorage.removeItem("suggestion_status");
    }

    const locationKeys = ['/projects-dashboard', '/keyword-research', `/projects`, `/competitive-research`, `/dashboard`, `/google-token`, `/edit-profile`, 'report-page', 'agency-dashboard-new'];

    if (!isMobile && locationKeys.includes(path)) {
      setToggle(false);
      localStorage.removeItem("toggle_menu");
      localStorage.removeItem("menu_active");
    }

    if (path !== `/projects`) {
      setProjectData(false);
    }

    if (path === `/edit-profile`) {
      localStorage.setItem("menu_item", "detail");
    }

    if (path !== `/ins-insights`) {
      localStorage.removeItem("add_comments");
    }

    if (path === `/fbmeta-dashboard`) {
      localStorage.removeItem("columnToggles");
    }

    if (path !== `/projects-dashboard`) {
      localStorage.removeItem("all_projects");
    }

    if (path !== `/crm`) {
      localStorage.removeItem("crm_active_key");
    }

    if (!table_Id && !isMobile && role === 'sub_admin') {
      setToggle(false);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, location.pathname]);

  const planInfo = search.get('info');

  const getUserProfileInfoHeader = async () => {
    const user_type = localStorage.getItem('user_type');
    try {
      if (authStorage.authToken) {
        var { data, status } = await profileDetail();
        if (status === 200) {
          dispatch({ type: SAVE_USER_INFO, payload: data?.data });
          const subscriptionjson = data?.data?.user_sub_details?.length > 0 && data?.data?.user_sub_details?.slice(-1)[0]?.subscription_json
          if (subscriptionjson) {
            const subscription = JSON.parse(subscriptionjson);
            const subType = subscription?.sub_type;
            if (subType || user_type) {
              dispatch({ type: USER_TYPE, payload: user_type ?? subType });
            } else {
              dispatch({ type: USER_TYPE, payload: 'user' });
            }
          } else {
            dispatch({ type: USER_TYPE, payload: 'user' });
          }
          if (data?.data?.email_verified_at === null && (role === 'admin' || role === 'sub_admin')) {
            if (!isObjectUndefined(planInfo)) {
              navigate(`/welcome-dm-cockpit?src=${planInfo?.src ?? ''}&offer=${planInfo?.offer ?? ''}&redirect_to=${planInfo?.redirect_to ?? ''}&path_name=${planInfo?.path_name ?? ''}`);
            }
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    const userSubDetails = profileDetails?.user_sub_details;
    if (Array.isArray(userSubDetails)) {
      const filteredFeatures = userSubDetails?.filter(el => el?.is_active === 1)?.flatMap(user => user?.subscription_json ? JSON.parse(user?.subscription_json)?.subscription_feature : [])?.find(feature => feature.default_name === "on_page_website_audit");
      const featureItems = filteredFeatures ? filteredFeatures?.feature_items?.find(el => el?.default_label === 'pages_to_crawl_per_project') : '';
      if (featureItems) {
        localStorage.setItem('project_crawl_count', featureItems?.value);
      }
      const freeActivePlan = userSubDetails?.find((el) => el?.is_active === 1);
      if (freeActivePlan) {
        const planDetails = JSON.parse(freeActivePlan?.subscription_json);
        if (planDetails?.is_free === 1) {
          localStorage.setItem('freePlan', true);
        } else {
          localStorage.removeItem('freePlan');
        }
      } else if (profileDetails?.is_active === 0) {
        localStorage.setItem('freePlan', true);
      }
      const isRankTrackerExpired = checkFeatureExpiry(userSubDetails, "rank_tracker");
      if (isRankTrackerExpired) {
        localStorage.setItem('rank_tracker', true);
      } else {
        localStorage.setItem('rank_tracker', false);
      }
      const isWebsiteAuditExpired = checkFeatureExpiry(userSubDetails, "on_page_website_audit");

      if (isWebsiteAuditExpired) {
        localStorage.setItem('website_audit', true);
      } else {
        localStorage.setItem('website_audit', false);
      }
      const isPaidAdsExpired = checkFeatureExpiry(userSubDetails, "paid_ads");
      if (isPaidAdsExpired) {
        localStorage.setItem('paid_ads', true);
      } else {
        localStorage.setItem('paid_ads', false);
      }
      const isGaOrGscExpired = checkFeatureExpiry(userSubDetails, "ga_or_gsc");
      if (isGaOrGscExpired) {
        localStorage.setItem('ga_or_gsc', true);
      } else {
        localStorage.setItem('ga_or_gsc', false);
      }
      const isSocialMediaExpired = checkFeatureExpiry(userSubDetails, "social_media_profiles");
      if (isSocialMediaExpired) {
        localStorage.setItem('social_media_profiles', true);
      } else {
        localStorage.setItem('social_media_profiles', false);
      }

      const isTeamsExpired = checkFeatureExpiry(userSubDetails, "teams");
      if (isTeamsExpired) {
        localStorage.setItem('teams', true);
      } else {
        localStorage.setItem('teams', false);
      }
      const isBacklinkExpired = checkFeatureExpiry(userSubDetails, "backlink");
      if (isBacklinkExpired) {
        localStorage.setItem('backlink_expiry', true);
      } else {
        localStorage.setItem('backlink_expiry', false);
      }
    }

    if (role === "user") {
      // || profileDetails?.parent_user?.is_active == 3
      if (profileDetails?.parent_user?.is_active == 0) {
        setDisable(false);
        if (!['cms', 'cms_sub_user'].includes(role)) {
          if (window.location.pathname !== '/subscription-plan') {
            // navigate('/edit-profile?key=subscription');
            navigate('/edit-profile');
            // navigate('/subscription-plan');
          }
        }
      } else {
        setDisable(true);
      }
    } else {
      // || profileDetails?.is_active == 3
      if (profileDetails?.is_active == 0) {
        setDisable(false);
        if (!['cms', 'cms_sub_user'].includes(role)) {
          if (window.location.pathname !== '/subscription-plan') {
            navigate('/edit-profile');
            // navigate('/subscription-plan');
          }
        }
      } else {
        setDisable(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileDetails, userInfo]);

  useEffect(() => {
    const savedCollapseState = JSON.parse(localStorage.getItem('openCollapseState'));
    if (savedCollapseState) {
      setOpenCollapse(savedCollapseState);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCollapse = (key) => {
    let newOpenCollapse;
    if (openCollapse.includes(key)) {
      newOpenCollapse = openCollapse.filter(item => item !== key);
    } else {
      newOpenCollapse = [...openCollapse, key];
    }
    setOpenCollapse(newOpenCollapse);
    localStorage.setItem('openCollapseState', JSON.stringify(newOpenCollapse));
  };

  const handleMenuActive = (key) => {
    if (!isMobile && role !== 'super_admin') {
      // const menuValue = defultKeys.includes(key) ? 'client-dashboard' : key;
      const menuValue = key;
      localStorage.setItem("menu_item", menuValue);
      setToggle(true);
    } else if (role === 'super_admin' && isMobile) {
      localStorage.setItem("menu_item", key);
      setToggle(true);
    }
  };

  const handleAllProject = (obj) => {
    setToggle(true);
    localStorage.setItem('toggle_menu', true);
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false } });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null } });
      localStorage.setItem('project_name', btoa(obj.url));
      localStorage.setItem('table_name', btoa(obj.id));
      localStorage.setItem('project_title', safeBtoa(obj.title));
      menuLocalStorageset();
      localStorage.setItem('chart_active', 'average');
      localStorage.setItem('seo_available', obj?.is_seo_available);
      localStorage.setItem('seo_audit_available', obj?.seo_status);
      if (obj?.is_seo_available == 1) {
        const crawl_limit = [{ value: obj?.seo_crawl_limit, label: obj?.seo_crawl_limit }];
        localStorage.setItem("selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("selected_limit");
      }
      if (obj?.seo_status == 1) {
        const crawl_limit = [{ value: obj?.seo_limit, label: obj?.seo_limit }];
        localStorage.setItem("audit_selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("audit_selected_limit");
      }
      clearLocalStorageItems();
      const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));
      if (hasValidPermission) {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      } else {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      }
    } else {
      localStorage.setItem('table_name', btoa(obj.id));
      localStorage.setItem('project_title', safeBtoa(obj.title));
      localStorage.setItem('project_url', false);
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const handleProjectAll = () => {
    setProjectData(true);
    if (table_name) {
      localStorage.removeItem('menu_hover');
    }
    localStorage.setItem('toggle_menu', true);
    setToggle(false);
    localStorage.setItem('menu_item', 'detail');
    ['table_name', 'project_title', 'project_name', 'site_property']?.forEach(key => localStorage.removeItem(key));
  };

  const handleDropdownClick = () => {
    setSearchValue('');
    setHoveredItem('');
    setSelectProjectShow(!selectProjectShow);
    if (role === 'super_admin' && !toggle) {
      setToggle(true);
    }
  };

  const filteredProjects = project && project?.filter((item) =>
    normalizeText(item?.title).includes(normalizeText(searchValue))
  ) || [];

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setSelectProjectShow(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMouseEnter = (event, item) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const parentRect = event.currentTarget.parentNode.getBoundingClientRect();
    const topOffset = rect.top - parentRect.top;
    setSubmenuPosition({ top: topOffset });
    setHoveredItem(item);
    clearLocalStorageItems();
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const handleHoverMenuActive = (key, hoveredItem) => {
    handleChangeProject(hoveredItem);
    localStorage.setItem("menu_item", key);
    localStorage.setItem('project_title', safeBtoa(hoveredItem?.title));
    localStorage.setItem('table_name', btoa(hoveredItem?.id));
    setToggle(true);
  };

  const handleMouseMenuEnter = () => {
    if (role !== 'super_admin' && menu_hover) {
      setToggle(true);
    }
  };

  const handleMouseMenuLeave = () => {
    if (role !== 'super_admin') {
      if (selectedProject) {
        setToggle(toggle_menu);
      } else if (menu_hover) {
        setToggle(false);
      }
    }
  };

  const handleRemoveStroge = (item) => {
    localStorage.setItem('dashboard_url', item);
    clearLocalStorageItems();

  }
  const handleRemoveStroge1 = () => {
    clearLocalStorageItems();
  }

  const restrictedRoles = ['super_admin', 'cms', 'cms_sub_user', 'user', 'client', 'manager', 'executive'];
  const isRestrictedRole = (role, restrictedList = restrictedRoles) => restrictedList.includes(role);

  const UserDropdownList = () => {
    return (
      !signup_email || !signup_new ? <ul className="dropdown-menu dropdown-menu-end">
        <>
          {!isRestrictedRole(role, ['cms', 'cms_sub_user']) && (
            <>
              <Link className="dropdown-item" to="/edit-profile">
                <EditProFileIcon /> Edit Profile
              </Link>
            </>
          )}
          {hasPermissions(['plan', 'wp_billing']) && !isRestrictedRole(role, ['super_admin', 'cms', 'cms_sub_user']) && (
            <Link className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} to="/payment?key=services">
              <PlansIcon /> Plans
            </Link>
          )}

          {userPermissions?.includes('billing_and_invoices') && !isRestrictedRole(role, restrictedRoles) && (
            <>
              <Link className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} to="/payment?key=subscriptions">
                <BillingsIcon /> Billing
              </Link>
              {/* <Link className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} to="/payment?key=transactions">
                <i className="ri-file-text-line"></i> Invoices
              </Link> */}
            </>
          )}

          {userPermissions?.includes('team_and_users') && !isRestrictedRole(role, restrictedRoles) && (
            <Link className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} to="/edit-profile?key=usermanagement">
              <TeamUsersIcon /> Teams / Users
            </Link>
          )}

          {/* {userPermissions?.includes('white_label') && !isRestrictedRole(role, restrictedRoles) && (
            <Link className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} to="/edit-profile?key=white-labels">
              <i className="ri-price-tag-line"></i> White Label
            </Link>
          )} */}

          {['user', 'client', 'manager', 'executive'].includes(role) && (
            <>
              <Link className="dropdown-item" to="/edit-profile?key=notifications">
                <MailNotificationsIcon /> Mail Notifications
              </Link>
              {userPermissions?.includes('team_and_users') && role !== 'client' && (
                <Link className="dropdown-item" to="/edit-profile?key=subuser">
                  <TeamUsersIcon /> Projects Management
                </Link>
              )}
            </>
          )}
          <Link to="https://www.dmcockpit.com/help-center" className={`dropdown-item ${userInfo?.is_active == 0 ? 'disabled' : ''}`} target='_blank'>
            <HelpCentreIcon /> Help Center
          </Link>
          {!isRestrictedRole(role, ['cms', 'cms_sub_user']) && (
            <>
              <div className="dropdown-divider"></div>
            </>
          )}
        </>
        <div className="dropdown-item text-danger" onClick={handleLogout}>
          <LogOutIcon /> Logout
        </div>
      </ul> : ''
    )
  }

  useEffect(() => {
    if (userInfo?.user_sub_details?.length === 0) {
      if (userInfo?.is_active === 3 || userInfo?.parent_user?.is_active === 3) {
        localStorage.setItem('signup_new', true);
        localStorage.setItem('user_type', 'agency');
        localStorage.setItem('plan_type', 3);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  return (
    <>
      <div className={`main-header ${!toggle ? 'is-active' : ''}`}>
        <div className={`inner-header-block ${role !== 'super_admin' ? (disable ? 'header' : 'disable') : ''}`}>
          <header id="page-topbar" className={role !== 'super_admin' ? 'bg-white' : 'bg-white'}>
            <div className="navbar-header">
              <div className="d-flex left-bar logo-plan-block">
                <div className="navbar-brand-box">
                  {role === 'cms' || role === 'cms_sub_user' ?
                    <Link to={role === 'cms' || role === 'cms_sub_user' ? '/blog' : '/'} className="logo logo-light">
                      <span className="logo-sm">
                        <svg width="364" height="130" viewBox="0 0 364 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M107.863 63.7567C107.863 85.1601 101.771 101.55 89.5884 112.926C77.4055 124.303 59.8137 129.994 36.8129 130H0V0H40.8149C62.0373 0 78.5176 5.60206 90.256 16.8062C101.994 28.0103 107.863 43.6605 107.863 63.7567ZM79.2346 64.4686C79.2346 36.5488 66.9039 22.5882 42.2427 22.5869H27.5642V107.243H39.3931C65.9487 107.243 79.2275 92.9853 79.2295 64.4696" fill="#2D023D" />
                          <path d="M173.111 129.998L141.809 28.0091H141.005C142.129 48.7585 142.692 62.6003 142.694 69.5346V130H118.06V0H155.592L186.359 99.4099H186.886L219.519 0H257.047V129.998H231.349V68.4638C231.349 65.5614 231.394 62.2119 231.483 58.4152C231.572 54.6186 231.972 44.5412 232.684 28.1831H231.879L198.358 129.996L173.111 129.998Z" fill="#2D023D" />
                          <path d="M326.468 22.3151C316.377 22.3151 308.564 26.1063 303.029 33.6888C297.494 41.2713 294.726 51.8378 294.725 65.3883C294.725 93.5847 305.306 107.683 326.468 107.683C335.348 107.683 346.103 105.463 358.734 101.023V123.513C348.35 127.837 336.758 129.999 323.96 130C305.566 130 291.497 124.421 281.752 113.263C272.007 102.104 267.134 86.0883 267.134 65.2142C267.134 52.0692 269.527 40.5518 274.313 30.6618C278.736 21.1711 285.927 13.2406 294.941 7.9124C303.908 2.63681 314.417 -0.00065191 326.468 1.20866e-07C338.749 1.20866e-07 351.09 2.96935 363.489 8.90805L354.838 30.7028C350.19 28.489 345.426 26.5255 340.568 24.8209C336.043 23.1961 331.275 22.3486 326.467 22.3141" fill="#2D023D" />
                        </svg>
                      </span>
                      <span className="logo-lg"> <LogoSvg /> </span>
                    </Link>
                    :
                    <>
                      <Link to={signup_email || signup_new ? '/' : role !== 'super_admin' ? (role !== 'client' || userPermissions?.includes('agency_dashboard')) ? '/projects-dashboard' : window.location.pathname : '/'} className="logo logo-light">
                        <span className="logo-sm">
                          <DMCLogo />
                        </span>
                        <span className="logo-lg"> <LogoSvg /> </span>
                      </Link>
                    </>
                  }
                </div>
                <button type="button" className="btn btn-sm px-3 font-size-24 header-item d-inline-flex d-desktop-none" id="vertical-menu-btn" onClick={handleToggleMenu} >
                  <i className="ri-menu-2-line align-middle"></i>
                </button>
                {!signup_email && !signup_new && !['super_admin', 'cms', 'cms_sub_user'].includes(role) ? (
                  <ul className='header-menu-list'>
                    {(role !== 'client' || userPermissions?.includes('agency_dashboard')) ? <li className={disable ? '' : 'disable'}>
                      <NavLink to="/projects-dashboard" onClick={handleRemoveStroge}><AllProjectIcons />all Projects</NavLink>
                    </li> : ''}
                    <li className={disable ? '' : 'disable'}>
                      <NavLink to="/keyword-research" onClick={handleRemoveStroge}><i className="ri-key-fill"></i> <span>Keyword Research</span></NavLink>
                    </li>
                    {hasPermissions(['competitive_research']) && <li className={disable ? '' : 'disable'}>
                      <NavLink to="/competitive-research" className="cr-navlink-wrapper" onClick={handleRemoveStroge}>
                        <CompetitiveIcons />
                        <span>Competitive Research</span>
                        <span className="cr-new-badge">New</span>
                      </NavLink>
                    </li>}
                    {hasPermissions(['dm_captain_ai']) && <li className={disable ? '' : 'disable'}>
                      <NavLink to="/chatbot-ai" onClick={handleRemoveStroge} className="ai-btn">
                        <i className="ri-robot-2-fill"></i>
                        <span>DM Captain AI</span>
                      </NavLink>
                    </li>}
                  </ul>
                ) : ''}
              </div>

              <div className="d-flex align-items-center ms-2">
                {(!signup_email || !signup_new) ? !['cms', 'cms_sub_user'].includes(role) && <div className='header-right-menu'>
                  {(userPermissions?.includes('plan')) && role !== 'super_admin' && <>
                    {!['executive', 'others', 'client', 'manager'].includes(role) &&
                      <div className="dropdown user-dropdown">
                        <button className={`engine-icons btn btn-green ${planLimit ? 'limit-over' : ''}`} type="button" data-bs-toggle={!signup_new ? "dropdown" : undefined} aria-expanded={!signup_new ? "false" : undefined}>
                          <KingCrownIcon /> My Plan
                        </button>
                        <ul className="dropdown-menu plan-limit-popup">
                          <PlanServicesPage setPlanLimit={setPlanLimit} handleRemoveStroge={handleRemoveStroge} />
                        </ul>
                      </div>
                    }
                  </>}
                </div>
                  : ''}
                <div className="dropdown d-inline-block user-dropdown profile-dropdown-block">
                  <button
                    type="button"
                    className="btn header-item user-name"
                    id={!signup_new ? "page-header-user-dropdown" : undefined}
                    data-bs-toggle={!signup_new ? "dropdown" : undefined}
                    aria-expanded={!signup_new ? "false" : undefined}
                    aria-haspopup={!signup_new ? "true" : undefined}
                  >
                    {['cms', 'cms_sub_user'].includes(role) ? <img className="rounded-circle header-profile-user" src={SiteLogo} alt="'" /> :
                      <img className="rounded-circle header-profile-user" src={profileDetails?.profile_url === '' ? DefultAvatar : profileDetails?.profile_url} alt="'" />}
                    <span>
                      <h5>{profileDetails?.first_name} {profileDetails?.last_name}</h5>
                      {profileDetails?.roles[0]?.name === 'sub_assign_user' ? 'Admin' : profileDetails?.roles[0]?.name?.replaceAll("_", " ")}
                    </span>
                    {!signup_new ? <i className="ri-arrow-down-s-line font-size-20"></i> : ''}
                  </button>
                  {UserDropdownList()}
                </div>
              </div>
            </div>
          </header>
          {(!signup_email && !signup_new) && !["/chatbot-ai"].includes(window.location.pathname) ? (<>
            {!['super_admin', 'cms', 'cms_sub_user'].includes(role) && <div className={`crawled-sidebar`}>
              <div className='hover-menu-block' onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}></div>
              {(role !== 'client' || userPermissions?.includes('agency_dashboard')) ? (<div className='all-siderbar-menu'>
                <ul>
                  <li className={disable ? 'hover-menu' : 'hover-menu disable'} onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}><span><SearchIcons />Search</span></li>
                  <li className={disable ? '' : 'disable'}><NavLink to="/projects-dashboard" onClick={handleRemoveStroge}><AllProjectIcons />
                    {/* {userTypeInfo === 'agency' && role === 'manager' && userPermissions?.includes('manager_dashboard') ? 'Manager' : 'Agency'} */}
                    {role === 'manager' ? 'Manager' : userPermissions?.includes('agency_dashboard') ? 'Agency' : 'Projects'} Dashboard
                  </NavLink>
                  </li>
                  {/* <li className={disable ? '' : 'disable'}><NavLink to="/agency-dashboard-new" onClick={handleRemoveStroge}><AllProjectIcons /> Dashboard New</NavLink></li> */}
                  {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) && <li className={disable ? '' : 'disable'}><NavLink to={"/ranking-dashboard"} onClick={() => handleRemoveStroge('ranking-dashboard')}><RankingIcons />ranking</NavLink></li>}
                  {hasPermissions(['website_audit', 'view_website_audit']) && <li className={disable ? '' : 'disable'}><NavLink to={"/audit-dashboard"} onClick={() => handleRemoveStroge('audit-dashboard')}><AuditIcons />audit</NavLink></li>}
                  {hasPermissions(['backlinks', 'view_backlinks']) && <li className={disable ? '' : 'disable'}><NavLink to={"/backlink-dashboard"} onClick={() => handleRemoveStroge('backlink-dashboard')}><BacklinksLinkIcons />backlink</NavLink></li>}
                  {hasPermissions(['facebook', 'instagram', 'linkedin', 'youtube']) ? (
                    <li className={disable ? '' : 'disable'}>
                      {(() => {
                        const path = window.location.pathname;
                        let linkPath = '';
                        if (path === `/project/${id}/ins-insights`) {
                          linkPath = '/instagram-dashboard';
                        } else if (path === `/project/${id}/linkedin-insights`) {
                          linkPath = '/linkedin-dashboard';
                        } else if (path === `/project/${id}/youtube`) {
                          linkPath = '/youtube-dashboard';
                        } else if (path === '/instagram-dashboard') {
                          linkPath = '/instagram-dashboard';
                        } else if (path === '/linkedin-dashboard') {
                          linkPath = '/linkedin-dashboard';
                        } else if (path === '/youtube-dashboard') {
                          linkPath = '/youtube-dashboard';
                        } else if (hasPermissions(['facebook'])) {
                          linkPath = '/facebook-dashboard';
                        } else if (hasPermissions(['instagram'])) {
                          linkPath = '/instagram-dashboard';
                        } else if (hasPermissions(['linkedin'])) {
                          linkPath = '/linkedin-dashboard';
                        } else if (hasPermissions(['youtube'])) {
                          linkPath = '/youtube-dashboard';
                        }
                        return (
                          <NavLink to={linkPath} onClick={() => handleRemoveStroge(linkPath)}>
                            <SocialMediaIcons /> social media
                          </NavLink>
                        );
                      })()}
                    </li>
                  ) : ''}
                  {hasPermissions(['google_ads']) && <li className={disable ? '' : 'disable'}><NavLink to={"/google-ads-dashboard"} onClick={() => handleRemoveStroge('google-ads-dashboard')}><GoogleAdsIcons />google ads</NavLink></li>}
                  {hasPermissions(['facebook_ads']) && <li className={disable ? '' : 'disable'}><NavLink to={"/fbmeta-dashboard"} onClick={() => handleRemoveStroge('fbmeta-dashboard')}><FBMetaAdsIcons />meta ads</NavLink></li>}
                  {hasPermissions(['google_analytics']) && <li className={disable ? '' : 'disable'}><NavLink to={"/analytics-dashboard"} onClick={() => handleRemoveStroge('analytics-dashboard')}><AnalyticsIcons />analytics</NavLink></li>}
                  {hasPermissions(['gsc']) && <li className={disable ? '' : 'disable'}><NavLink to={"/console-dashboard"} onClick={() => handleRemoveStroge('console-dashboard')}><GoogleConsoleIcons />GSC</NavLink></li>}

                  {hasPermissions(['reports']) && <li className={disable ? '' : 'disable'}>
                    <NavLink to={"/report-page"} onClick={handleRemoveStroge1}><ReportsIcons />Report</NavLink>
                  </li>}
                  {hasPermissions(['notes']) && <li className={disable ? '' : 'disable'}>
                    <NavLink to={"/note-dashboard"} onClick={handleRemoveStroge1}><NotesIcons />Notes</NavLink>
                  </li>}
                  {hasPermissions(['dm_captain_ai']) && <li className={disable ? '' : 'disable'}>
                    <NavLink to={"/chatbot-ai"} onClick={handleRemoveStroge1}><CaptainIcons />AI</NavLink>
                  </li>}
                  {(hasPermissions(['plan', 'billing_and_invoices', 'wp_billing'])) && <li><NavLink to={"/payment"} onClick={handleRemoveStroge1}><PlansPricingIcons />payment</NavLink></li>}
                  {role !== 'executive' && role !== 'manager' && role !== 'others' && role !== 'client' && <>
                    <li><NavLink to={"/edit-profile"}><SettingsIcons />Setting</NavLink></li>
                  </>}
                  <li onClick={handleLogout}><span className='no-filter'><PowerIcons />sign out</span></li>
                </ul>
              </div>) : ""}
            </div>}
            <div className={`vertical-menu`}>
              <div className="h-100">
                <div id="sidebar-menu">
                  {!isMobile &&
                    <button type="button" className="crawled-toggle-icon d-mobile-none" id="vertical-menu-btn" onClick={handleToggleMenu}>
                      <i className={!toggle ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'}></i>
                    </button>
                  }
                  {!['cms', 'cms_sub_user'].includes(role) && <>
                    <ul className='project-menu-list' onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}>
                      <li>
                        {(role !== 'client' || userPermissions?.includes('agency_dashboard')) ? <NavLink to="/projects-dashboard" className="menu-item" onClick={handleProjectAll}>
                          <i className="ri-home-8-line"></i>
                          <span>All Project</span>
                        </NavLink> : ''}
                        {isMobile ?
                          <div className="dropdown project-dropdropdown-list">
                            <SearchSelect
                              options={project || []}
                              getOptionLabel={(opt) => opt?.title?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')}
                              getOptionValue={(opt) => opt?.id}
                              onChange={(obj) => {
                                handleChangeProject(obj);
                                setSelectedProject(obj);
                                setProjectData(false);
                              }}
                              formatOptionLabel={project => (
                                <div className="project-item">
                                  <img src={getFaviconUrl(project?.url)} title={project?.url} width={16} alt={project?.url} />
                                  <span>{project?.title}</span>
                                </div>
                              )}
                              maxMenuHeight={200}
                              placeholder={<div className='project-placeholder'><ImagePath iconName="sidebar/default-project.png" />Select Project</div>}
                              value={selectedProject}
                            />
                          </div> :
                          <div className='menu-project-select' ref={dropdownRef}>
                            <div className="project-toggle-select">
                              <ProjectSelectInput
                                isDropdownOpen={selectProjectShow}
                                selectedProject={selectedProject}
                                searchValue={searchValue}
                                onSearchChange={setSearchValue}
                                onToggleClick={handleDropdownClick}
                              />
                            </div>
                            {selectProjectShow && (
                              <div className='project-select-content open' onMouseLeave={handleMouseLeave}>
                                {filteredProjects?.length > 0 ? <>
                                  <ul className='project-dropdown-list'>
                                    {filteredProjects?.map((item, i) => (
                                      <li key={i} className={`project-list ${item?.id === selectedProject?.id ? 'active' : ''}`}
                                        onClick={() => handleChangeProject(item)}
                                        onMouseEnter={(e) => handleMouseEnter(e, item)}
                                      >
                                        <div className="project-item">
                                          <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
                                          <span>{item?.title}</span>
                                          <i className="ri-arrow-right-s-line"></i>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                  {hoveredItem && (
                                    <div className='project-sections-menu' style={{
                                      top: hoveredItem ? `${submenuPosition.top}px` : 'auto',
                                      display: hoveredItem ? 'block' : 'none'
                                    }}>
                                      <ProjectHoverItems
                                        hoveredItem={hoveredItem}
                                        handleHoverMenuActive={handleHoverMenuActive}
                                      />
                                    </div>)}
                                </> : <div className='nodata-title'>No Data Found</div>}
                              </div>
                            )}
                          </div>}
                      </li>
                    </ul>
                  </>}
                  <ul className="menu-list list-unstyled menu-scroll" id="side-menu" onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}>
                    <>
                      {role === 'super_admin' && (<>
                        <li className={(openCollapse || []).includes("dashboard") ? 'is_active' : ''} onClick={() => handleCollapse("dashboard")}>
                          <NavLink to="/dashboard" className='collapse' onClick={() => handleMenuActive("dashboard")}>
                            <TooltipLink value="Dashboard" content={<ImagePath iconName="sidebar/dashboard.png" />} />
                            <span>Dashboard</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("plans") ? 'is_active' : ''}>
                          <a className={`has-arrow ${window.location.pathname === `/create-plan-features` && !isMobile && !toggle ? 'active' : ''}`}
                            onClick={() => {
                              handleCollapse("plans");
                              if (!toggle) {
                                navigate('/create-plan-features')
                              }
                            }}>
                            <TooltipLink value="Plans & Pricing" content={<ImagePath iconName="sidebar/pricing.png" />} />
                            <span>Plans & Pricing</span>
                          </a>
                          <Collapse in={(openCollapse || []).includes("plans")} timeout={300}>
                            <ul className="sub-menu">
                              <li>
                                <NavLink to="/create-plan-features" onClick={() => handleMenuActive("create-plan-features")}>Create Plan Feature</NavLink>
                              </li>
                              <li>
                                <NavLink to="/create-plan" className={window.location.pathname === `/edit-plan/${plan_id}` ? 'active' : ''} onClick={() => handleMenuActive("create-plan")}>Create Plans</NavLink>
                              </li>
                            </ul>
                          </Collapse>
                        </li>
                        <li className={(openCollapse || []).includes("whatsapp_ai") ? 'is_active' : ''}>
                          <a className={`has-arrow ${window.location.pathname === `/wp-plan` && !isMobile && !toggle ? 'active' : ''}`}
                            onClick={() => {
                              handleCollapse("whatsapp_ai");
                              if (!toggle) {
                                navigate('/wp-plan')
                              }
                            }}
                          >
                            <TooltipLink value="Whatsapp AI" content={<ImagePath iconName="sidebar/whatsapp-ai.png" />} />
                            <span>Whatsapp AI</span>
                          </a>
                          <Collapse in={(openCollapse || []).includes("whatsapp_ai")} timeout={300}>
                            <ul className="sub-menu">
                              <li>
                                <NavLink to="/wp-plan" onClick={() => handleMenuActive("wp-create-plan")}>Plans</NavLink>
                              </li>
                              <li>
                                <NavLink to="/wp-keys" onClick={() => handleMenuActive("wp-key")}>Api Key</NavLink>
                              </li>
                            </ul>
                          </Collapse>
                        </li>
                        <li className={(openCollapse || []).includes("user_permissions") ? 'is_active' : ''}>
                          <NavLink to="/user-permissions" onClick={() => handleMenuActive("user_permissions")}>
                            <TooltipLink value="User Permissions" content={<ImagePath iconName="sidebar/user-permission.png" />} />
                            <span>User Permissions</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("token") ? 'is_active' : ''}>
                          <NavLink to="/google-token" onClick={() => handleMenuActive("google-token")}>
                            <TooltipLink value="Google Token" content={<ImagePath iconName="sidebar/google-token.png" />} />
                            <span>Google Token</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("coupon") ? 'is_active' : ''}>
                          <NavLink to="/coupon" onClick={() => handleMenuActive("coupon")}>
                            <TooltipLink value="Coupon" content={<ImagePath iconName="sidebar/coupon.png" />} />
                            <span>Coupon</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("competitive-failed-apis") ? 'is_active' : ''}>
                          <NavLink to="/competitive-failed-apis" onClick={() => handleMenuActive("competitive-failed-apis")}>
                            <TooltipLink value="Competitive Failed API's" content={<ImagePath iconName="sidebar/api-error.png" />} />
                            <span>Competitive Failed API's</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("billing-page") ? 'is_active' : ''}>
                          <NavLink to="/billing-page" onClick={() => handleMenuActive("billing-page")}>
                            <TooltipLink value="Billing Details" content={<ImagePath iconName="sidebar/pricing.png" />} />
                            <span>Billing Details</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("website-audit-page") ? 'is_active' : ''}>
                          <NavLink to="/website-audit-page" onClick={() => handleMenuActive("website-audit-page")}>
                            <TooltipLink value="Website Audit" content={<ImagePath iconName="sidebar/website-audit.png" />} />
                            <span>Website Audit</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("backlink-page") ? 'is_active' : ''}>
                          <NavLink to="/backlink-page" onClick={() => handleMenuActive("backlink-page")}>
                            <TooltipLink value="Backlink" content={<ImagePath iconName="sidebar/backlink.png" />} />
                            <span>Backlink</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("trash-project") ? 'is_active' : ''}>
                          <NavLink to="/trash-project" onClick={() => handleMenuActive("trash-project")}>
                            <TooltipLink value="Trash Project" content={<ImagePath iconName="sidebar/trash-project.png" />} />
                            <span>Trash Project</span>
                          </NavLink>
                        </li>
                      </>)}
                      {!['cms', 'cms_sub_user'].includes(role) && <>
                        {id ? (
                          <>
                            {project_name || project_title ? (
                              <li>
                                <NavLink className="menu-item" to={`/project/${id}/client-dashboard`} onClick={() => handleMenuActive("client-dashboard")} ><i className="ri-article-line"></i>
                                  <span className='text-capitalize'>{selectedProject?.title ?? selectedProject?.url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')}</span> <i className="ri-arrow-down-s-line client-dashboard-arrow"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#collapseOne"
                                    aria-expanded="true"
                                    aria-controls="collapseOne"></i>
                                </NavLink>
                                <ul
                                  id="collapseOne"
                                  className="accordion-collapse collapse show sub-menu"
                                  data-bs-parent="#accordionExample"
                                >

                                  {hasPermissions(['keyword_ranking', 'view_keyword_ranking', 'website_audit', 'backlinks', 'view_website_audit', 'view_backlinks']) ? <li className={(openCollapse || []).includes("seo") ? 'is_active' : ''}>
                                    <a className="has-arrow" onClick={() => handleCollapse("seo")}>
                                      <span>SEO</span>
                                    </a>
                                    <Collapse in={(openCollapse || []).includes("seo")} timeout={300}>
                                      <ul className="sub-menu inner-submenu">
                                        {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) ? (
                                          <li className={(openCollapse || []).includes("ranking") ? 'is_active' : ""}>
                                            <a type='button' className={`has-arrow ranking-link ${connectionToken?.is_ranking_setup ? '' : 'flags-deactive'}`} onClick={() => handleCollapse("ranking")}><KeywordRankingIcons />Ranking <ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_ranking_setup} /></a>
                                            <Collapse in={(openCollapse || []).includes("ranking")} timeout={300}>
                                              <ul className="sub-menu">
                                                <li>
                                                  <NavLink to={`/project/${id}/summary`} onClick={() => handleMenuActive("summary")}>Summary</NavLink>
                                                </li>
                                                <li>
                                                  <NavLink to={`/project/${id}/detail`} onClick={() => handleMenuActive("detail")}>Detail</NavLink>
                                                </li>
                                                <li>
                                                  <NavLink to={`/project/${id}/report`} onClick={() => handleMenuActive("report")}>Report</NavLink>
                                                </li>
                                                <li>
                                                  <NavLink to={`/project/${id}/competitor`} onClick={() => handleMenuActive("competitor")}>My Competitors</NavLink>
                                                </li>
                                              </ul>
                                            </Collapse>
                                          </li>
                                        ) : ''}
                                        {hasPermissions(['website_audit', 'view_website_audit']) ? <>
                                          <li className={connectionToken?.seo_status ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/on-page-seo`} onClick={() => handleMenuActive("on-page-seo")}><OnpagesIcons />Onpage <ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.seo_status === 2} /></NavLink>
                                          </li>
                                          <li className={connectionToken?.seo_status ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/seo-audit`} onClick={() => handleMenuActive("seo-audit")}><WebsiteAuditIcons />Website Audit <ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.seo_status === 2} /></NavLink>
                                          </li>
                                        </> : ''}
                                        {/* <li>
                                        <NavLink to={`/project/${id}/optimizations-pagev1`} onClick={() => handleMenuActive("optimizations-pagev1")}><WebsiteAuditIcons />On-Page Optimisation</NavLink>
                                        </li> */}
                                        {hasPermissions(['backlinks', 'view_backlinks']) && (<li className={connectionToken?.backlink_status ? '' : 'flags-deactive'}>
                                          <NavLink to={`/project/${id}/backlink`} onClick={() => handleMenuActive("backlink")}><BacklinkIcons /><span>Backlink</span><ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.backlink_status} /></NavLink>
                                        </li>)}
                                      </ul>
                                    </Collapse>
                                  </li> : ''}
                                  {hasPermissions(['facebook', 'instagram', 'linkedin', 'youtube', 'planner', 'view_planner']) ? <li className={(openCollapse || []).includes("socialmedia") ? 'is_active' : ''}>
                                    <a className="has-arrow" onClick={() => handleCollapse("socialmedia")}>
                                      <span>Social</span></a>
                                    <Collapse in={(openCollapse || []).includes("socialmedia")} timeout={300}>
                                      <ul className="sub-menu">
                                        {hasPermissions(['facebook']) && <>
                                          <li className={connectionToken?.is_insight_fb ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/facebook-insights`} onClick={() => handleMenuActive("facebook-insights")}><FacebookIcons />Facebook<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_insight_fb} /></NavLink>
                                          </li>
                                        </>}
                                        {hasPermissions(['instagram']) && <li className={connectionToken?.is_insight_insta ? '' : 'flags-deactive'}>
                                          <NavLink to={`/project/${id}/ins-insights`} onClick={() => handleMenuActive("ins-insights")}><img src={InstagramIcon} alt="Instagram" title="Instagram" />Instagram<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_insight_insta} /></NavLink>
                                        </li>}
                                        {hasPermissions(['linkedin']) && <li className={connectionToken?.is_linkedin ? '' : 'flags-deactive'}>
                                          <NavLink to={`/project/${id}/linkedin-insights`} onClick={() => handleMenuActive("linkedin-insights")}><LinkedinIcons />LinkedIn<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_linkedin} /></NavLink>
                                        </li>
                                        }
                                        {hasPermissions(['youtube']) && <li className={connectionToken?.is_youtube ? '' : 'flags-deactive'}>
                                          <NavLink to={`/project/${id}/youtube`} onClick={() => handleMenuActive("youtube")}><YouTubeIcons />Youtube<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_youtube} /></NavLink>
                                        </li>
                                        }
                                        {hasPermissions(['planner', 'view_planner']) &&
                                          <li>
                                            <NavLink to={`/project/${id}/fb-scheduling`} onClick={() => handleMenuActive("fb-scheduling")}><PlanningIcons />Scheduling</NavLink>
                                          </li>
                                        }
                                      </ul>
                                    </Collapse>
                                  </li>
                                    : ''}
                                  {hasPermissions(['google_ads', 'facebook_ads']) ? <li className={(openCollapse || []).includes("performace") ? 'is_active' : ''}>
                                    <a className="has-arrow" onClick={() => handleCollapse("performace")}> <span>Paid Media</span></a>
                                    <Collapse in={(openCollapse || []).includes("performace")} timeout={300}>
                                      <ul className="sub-menu connections-menu">
                                        {hasPermissions(['google_ads']) &&
                                          <>
                                            <li className={connectionToken?.is_g_ads ? '' : 'flags-deactive'}>
                                              <NavLink to={`/project/${id}/google-ads`} onClick={() => handleMenuActive("google-ads")}><GoogleAdsBigIcons />Google Ads<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_g_ads} /></NavLink>
                                            </li>
                                          </>
                                        }
                                        {hasPermissions(['facebook_ads']) &&
                                          <li className={connectionToken?.is_fb_ads ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/facebook`} onClick={() => handleMenuActive("facebook")}><MetaAdsBigIcons />Meta Ads<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_fb_ads} /></NavLink>
                                          </li>
                                        }
                                      </ul>
                                    </Collapse>
                                  </li>
                                    : ''}
                                  {hasPermissions(['google_analytics', 'gsc']) ? <li className={(openCollapse || []).includes("analytics") ? 'is_active' : ''}>
                                    <a className="has-arrow" onClick={() => handleCollapse("analytics")}>
                                      <span>Analytics & Traffic</span></a>
                                    <Collapse in={(openCollapse || []).includes("analytics")} timeout={300}>
                                      <ul className="sub-menu connections-menu">
                                        {hasPermissions(['google_analytics']) &&
                                          <li className={connectionToken?.is_ga4 ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/google-analytics`} onClick={() => handleMenuActive("google-analytics")}><GoogleAnalyticsIcons />Google Analytics<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_ga4} /></NavLink>
                                          </li>
                                        }
                                        {hasPermissions(['gsc']) &&
                                          <li className={connectionToken?.is_gsc ? '' : 'flags-deactive'}>
                                            <NavLink to={`/project/${id}/google-console`} onClick={() => handleMenuActive("google-console")}><GSCMenuIcons />GSC<ConnectionFlags loading={connectionLoading} isStatus={connectionToken?.is_gsc} /></NavLink>
                                          </li>
                                        }
                                      </ul>
                                    </Collapse>
                                  </li> : ''}
                                  {hasPermissions(['inquiry', 'view_inquiry']) ? <>
                                    <li className={(openCollapse || []).includes("crm") ? 'is_active' : ''}>
                                      <a className="has-arrow" onClick={() => handleCollapse("crm")}>
                                        <span>CRM</span>
                                      </a>
                                      <Collapse in={(openCollapse || []).includes("crm")} timeout={300}>
                                        <ul className="sub-menu">
                                          <li>
                                            <NavLink to={`/project/${id}/inquiry`} onClick={() => handleMenuActive("inquiry")}> <InquiryBigIcons />Inquiry</NavLink>
                                          </li>
                                          {role !== 'client' && <li>
                                            <NavLink to={`/project/${id}/api-documentation`} onClick={() => handleMenuActive("api-documentation")}><ApiIcons /> API</NavLink>
                                          </li>}
                                          <li>
                                            <NavLink to={`/project/${id}/crm`} onClick={() => handleMenuActive("inquiry")}>CRM overview</NavLink>
                                          </li>
                                        </ul>
                                      </Collapse>
                                    </li></> : ''}
                                </ul>
                              </li>
                            ) : ''}
                            {hasPermissions(['notes']) && <li className={(openCollapse || []).includes("notes") ? 'is_active' : ''}>
                              <NavLink to={`/project/${id}/notes`} onClick={() => handleMenuActive("notes")} className="menu-item"><NotesBigsIcons /><span>Notes</span></NavLink>
                            </li>}
                            <li className={(openCollapse || []).includes("connections") ? 'is_active' : ''}>
                              <NavLink to={`/project/${id}/connections`} onClick={() => handleMenuActive("connections")} className="menu-item"> <ConnectionsIcons /> <span>Connections</span></NavLink>
                            </li>
                            {/* <li className={(openCollapse || []).includes("agency-dashboard") ? 'is_active' : ''}>
                                <NavLink to={`/project/${id}/agency-dashboard`} onClick={() => handleMenuActive("connections")} className="menu-item"><img src={ConnectionIcon} alt="agency-dashboard" /> <span>Agency Dashboard</span></NavLink>
                            </li> */}
                          </>) : null}

                        {role !== 'super_admin' && <>
                          {projectData ? <>
                            {isArrayValid(project)?.map((item, i) => {
                              return (
                                <li className="project-list" key={i}>
                                  <a className="project-item" onClick={() => handleAllProject(item)}>
                                    <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
                                    <span>{item?.title}</span>
                                  </a>
                                </li>
                              );
                            })}
                          </> : ''}
                        </>}
                      </>}

                      {role === 'cms' && <>
                        <li className={(openCollapse || []).includes("author") ? 'is_active' : ''}>
                          <NavLink to="/cms/author" onClick={() => setToggle(toggle_menu)}>
                            <i className="ri-user-3-line"></i>
                            <span>Author</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("blog") ? 'is_active' : ''}>
                          <NavLink to="/cms/blog" className={window.location.pathname === `/cms` ? 'active' : ''} onClick={() => setToggle(toggle_menu)}>
                            <i className="ri-article-line"></i>
                            <span>Blogs Post</span>
                          </NavLink>
                        </li>
                        <li className={(openCollapse || []).includes("blog-user") ? 'is_active' : ''}>
                          <NavLink to="/cms/blog-user" onClick={() => setToggle(toggle_menu)}>
                            <i className="ri-team-line"></i>
                            <span>Users</span>
                          </NavLink>
                        </li>
                      </>
                      }
                      {role == 'cms_sub_user' &&
                        <li className={(openCollapse || []).includes("blog") ? 'is_active' : ''}>
                          <NavLink to="/cms/blog" className={window.location.pathname === `/cms` ? 'active' : ''} onClick={() => setToggle(toggle_menu)}>
                            <i className="ri-article-line"></i>
                            <span>Blogs Post</span>
                          </NavLink>
                        </li>
                      }
                    </>
                  </ul>
                </div>
              </div>
            </div>
          </>) : ''}
        </div >
        {!toggle ? <div className='header-overly' onClick={handleToggleMenu}></div> : ''}
      </div>
    </>
  );
}
