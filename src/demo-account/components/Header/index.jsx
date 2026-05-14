import React, { useEffect, useRef, useState } from 'react';
import DefultAvatar from '../../../assets/images/default-avatar.png';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO, SAVE_USER_INFO, } from '../../../redux/constants/actionTypes';
import { clearLocalStorageItems, getFaviconUrl, isArrayValid, menuLocalStorageset, redirectToDomain } from '../../../helper';
import { authStorage } from '../../../helper/auth';
import ConnectionIcon from "../../../assets/images/connection.png";
import InstagramIcon from "../../../assets/images/instagram-menu.png";
import { Collapse } from 'react-bootstrap';
import { ProjectSelectInput, ProjectHoverItems } from './project-dropdown';
import LogoSvg from '../../../components/logo';
import { AnalyticsIcons, AuditIcons, GoogleAdsIcons, FBMetaAdsIcons, RankingIcons, GoogleConsoleIcons, PlansPricingIcons, BacklinksLinkIcons, SocialMediaIcons, AllProjectIcons, WebsiteAuditIcons, KeywordRankingIcons, GSCMenuIcons, BacklinkIcons, FacebookIcons, LinkedinIcons, PlanningIcons, DMCLogo, SearchIcons, CaptainIcons, SettingsIcons, YouTubeIcons, HelpIcon, SettingsIcon, EngineWarningIcon, NotificationsIcon, PowerIcons, GoogleAnalyticsIcons, GoogleAdsBigIcons, MetaAdsBigIcons } from '../../../components/icons/icons';
import useMediaQuery from '../../../helper/useMediaQuery';
import SearchSelect from '../../../components/select';
import PlanServicesPage from './plan-limit';
import { projectArrayList } from './data';
import { clearLoginData } from '../../../redux/actions/userAction';
import { userProfileData } from '../../pages/ProfileManagements/data';

export default function HeaderNavbar() {
  let { id } = useParams();
  const isMobile = useMediaQuery(993);
  const navigate = useNavigate();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const [toggle, setToggle] = useState(localStorage.getItem("toggle_menu") === "false");
  const [project, setProject] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const dispatch = useDispatch();
  const [profileDetails, setProfileDetails] = useState();
  const [projectData, setProjectData] = useState(false);
  const [toggleCrawled, setToggleCrawled] = useState(false);
  const menu_item = localStorage.getItem('menu_item')
  const [searchValue, setSearchValue] = useState("");
  const [selectProjectShow, setSelectProjectShow] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0 });
  const dropdownRef = useRef(null);
  const menu_hover = localStorage.getItem("menu_hover")
  const toggle_menu = localStorage.getItem("toggle_menu");
  const table_name = localStorage.getItem('table_name');
  const windowPath = (paths) => paths.includes(window.location.pathname);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { token } = useSelector((state) => state?.user);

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
  }, [toggle]);

  useEffect(() => {
    if (isMobile) {
      setToggle(true);
      localStorage.removeItem('toggle_menu');
      localStorage.removeItem("menu_hover")
    } else {
      setToggle(localStorage.getItem("toggle_menu") === "false")
    }
  }, [isMobile]);

  useEffect(() => {
    if (userProfileData) {
      setProfileDetails(userProfileData);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [userProfileData]);

  useEffect(() => {
    getUserProfileInfoHeader();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    (async () => {
      if (search.get('checkuser') == '1') {
        getUserProfileInfoHeader();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const getUserProfileInfoHeader = async () => {
    try {
      dispatch({ type: SAVE_USER_INFO, payload: userProfileData });
    } catch (error) {

    }
  };

  const domainName = window.location.hostname;
  const handleLogout = async () => {
    dispatch(clearLoginData());
    let keysToKeep = ['cookie-expires', 'persist:root'];
    let allKeys = Object.keys(localStorage);
    let keysToRemove = allKeys?.filter(key => !keysToKeep.includes(key));
    keysToRemove.forEach(function (key) {
      localStorage.removeItem(key);
    });
    authStorage.deleteAuthDetails();
    redirectToDomain(domainName)
  };

  useEffect(() => {
    if (userInfo?.is_active == 1) {
      getAllProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const getAllProject = async () => {
    try {
      setProject(projectArrayList);
      const projectId = atob(id);
      const obj = projectArrayList?.find((el) => el?.id == projectId);
      setSelectedProject(obj);
      if (obj) {
        setToggle(true);
        localStorage.setItem('toggle_menu', true);
      }
      menuLocalStorageset();
      const menuActive = JSON.parse(localStorage.getItem('menu_active')) || [];
      setOpenCollapse(menuActive);
    } catch (error) {
      // console.log("error",error);
    }
  };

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
      localStorage.setItem('project_name', btoa(obj.url));
      localStorage.setItem('table_name', btoa(obj.id));
      localStorage.setItem('project_title', btoa(obj.title));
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
      navigate(`/demo/project/${btoa(obj?.id)}/${menu_item}`);
    } else {
      localStorage.setItem('table_name', btoa(obj?.id));
      localStorage.setItem('project_title', btoa(obj?.title));
      localStorage.removeItem('project_name');
      localStorage.setItem('project_url', false);
      navigate(`/demo/project/${btoa(obj?.id)}/connections`);
    }
  };

  useEffect(() => {
    if (project?.length) {
      const table_Id = id ? atob(id) : ''
      if (table_Id) {
        getAllProject();
      } else {
        setSelectedProject(null)
      }
    }
    if (window.location.pathname !== `/demo/project/${btoa(id)}/on-page-seo`) {
      localStorage.removeItem("suggestion_status");
    }
    if (window.location.pathname === `/demo/projects` || window.location.pathname === `/demo/keyword-research` || window.location.pathname === `/dashboard` || window.location.pathname === `/demo/google-token` || window.location.pathname === `/demo/edit-profile`) {
      localStorage.removeItem("menu_active");
    }
    if (window.location.pathname !== `/demo/projects`) {
      setProjectData(false);
    }
    if (window.location.pathname == `/demo/edit-profile`) {
      localStorage.setItem('toggle_menu', true);
      setToggle(false);
      localStorage.setItem("menu_item", 'detail');
    }
    if (window.location.pathname !== `/demo/ins-insights`) {
      localStorage.removeItem("add_comments");
    }
    if (window.location.pathname === `/demo/fbmeta-dashboard`) {
      localStorage.removeItem("columnToggles");
    }
    if (window.location.pathname !== `/demo/projects-dashboard`) {
      localStorage.removeItem("all_projects");
    }
    const table_Id = id ? atob(id) : ''
    if (!table_Id && !isMobile) {
      setToggle(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, location.pathname])

  const [openCollapse, setOpenCollapse] = useState([]);

  useEffect(() => {
    const savedCollapseState = JSON.parse(localStorage.getItem('openCollapseState'));
    if (savedCollapseState) {
      setOpenCollapse(savedCollapseState);
    }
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
    if (!isMobile) {
      if (key === 'create-plan' || key === 'create-plan-features') {
        localStorage.setItem("menu_item", 'detail');
      } else {
        localStorage.setItem("menu_item", key);
      }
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
      localStorage.setItem('project_title', btoa(obj.title));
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
      navigate(`/demo/project/${btoa(obj?.id)}/${menu_item}`);
    } else {
      localStorage.setItem('table_name', btoa(obj.id));
      localStorage.setItem('project_title', btoa(obj.title));
      localStorage.setItem('project_url', false);
      navigate(`/demo/project/${btoa(obj?.id)}/connections`);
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
    ['table_name', 'project_title', 'project_name','site_property']?.forEach(key => localStorage.removeItem(key));
  };

  const handleDropdownClick = () => {
    setSearchValue('');
    setHoveredItem('');
    setSelectProjectShow(!selectProjectShow)
  };

  const filteredProjects = project?.filter((item) =>
    item?.title?.match(new RegExp(searchValue, "i"))
  );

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
    localStorage.setItem('project_title', btoa(hoveredItem?.title));
    localStorage.setItem('table_name', btoa(hoveredItem?.id));
    setToggle(true);
  };

  const handleToggleMenu = () => {
    setToggle(!toggle);
    if (!toggle) {
      localStorage.removeItem("menu_hover")
    } else {
      localStorage.setItem("menu_hover", true);
    }
  };

  const handleMouseMenuEnter = () => {
    if (menu_hover) {
      setToggle(true);
    }
  };

  const handleMouseMenuLeave = () => {
    if (selectedProject) {
      setToggle(toggle_menu);
    } else if (menu_hover) {
      setToggle(false);
    }
  };

  const handleRemoveStroge = (item) => {
    localStorage.setItem('dashboard_url', item);
    clearLocalStorageItems();

  }
  const handleRemoveStroge1 = () => {
    clearLocalStorageItems();
  }

  const UserDropdownList = () => {
    return (
      <ul className="dropdown-menu dropdown-menu-end">
        <Link className="dropdown-item" to="/demo/edit-profile">
          <i className="ri-user-line"></i> Edit Profile
        </Link>
        <Link className={`dropdown-item ${userProfileData?.is_active == 0 ? 'disabled' : ''}`} to="/demo/payment?key=services">
          <i className="ri-wallet-2-line"></i>Plans
        </Link>
        <Link className={`dropdown-item ${userProfileData?.is_active == 0 ? 'disabled' : ''}`} to="/demo/payment?key=subscriptions">
          <i className="ri-exchange-dollar-line"></i> Billing
        </Link>
        <Link className={`dropdown-item ${userProfileData?.is_active == 0 ? 'disabled' : ''}`} to="/demo/payment?key=transactions">
          <i className="ri-file-text-line"></i> Invoices
        </Link>
        <Link className={`dropdown-item ${userProfileData?.is_active == 0 ? 'disabled' : ''}`} to="/demo/edit-profile?key=usermanagement">
          <i className="ri-team-line"></i> Teams / Users
        </Link>
        <Link className={`dropdown-item ${userProfileData?.is_active == 0 ? 'disabled' : ''}`} to="/demo/edit-profile?key=white-labels">
          <i className="ri-price-tag-line"></i> White Label
        </Link>
        <div className="dropdown-divider"></div>
        <button className="dropdown-item text-danger" onClick={handleLogout}>
          <i className="ri-shut-down-line text-danger"></i> Logout
        </button>
      </ul>
    )
  }

  const baseDomain = domainName === 'online.dmcockpit.com' ? 'https://www.dmcockpit.com' : 'https://test.dmcockpit.com';
  const domainUrl = `${baseDomain}/plans-and-pricing`;

  return (
    <>
      <div className={`main-header ${!toggle ? 'is-active' : ''} ${toggleCrawled ? 'is-crawled' : ''}`}>
        <header id="page-topbar" className='bg-white'>
          <div className="navbar-header">
            <div className="d-flex left-bar logo-plan-block">
              <div className="navbar-brand-box">
                <Link to={'/projects-dashboard'} className="logo logo-light">
                  <span className="logo-sm">
                    <DMCLogo />
                  </span>
                  <span className="logo-lg"> <LogoSvg /> </span>
                </Link>
              </div>
              <button type="button" className="btn btn-sm px-3 font-size-24 header-item d-inline-flex d-desktop-none" id="vertical-menu-btn" onClick={handleToggleMenu} >
                <i className="ri-menu-2-line align-middle"></i>
              </button>
              <ul className='header-menu-list'>
                <li>
                  <NavLink to="/demo/projects-dashboard" onClick={handleRemoveStroge}><AllProjectIcons />all Projects</NavLink>
                </li>
                <li><NavLink to={"/demo/audit-dashboard"} onClick={() => handleRemoveStroge('audit-dashboard')}><AuditIcons />website audit</NavLink></li>
                <li>
                  <NavLink to={domainUrl} target='_blank' className="menu-item" onClick={handleRemoveStroge}><i className="ri-flashlight-fill"></i> <span>Upgrade Now</span></NavLink>
                </li>
              </ul>
            </div>
            <div className="d-flex align-items-center">
              <div className='header-right-menu'>
                <div className="dropdown user-dropdown">
                  <button className='dropdown-toggle engine-icons' type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <EngineWarningIcon />
                  </button>
                  <ul className="dropdown-menu plan-limit-popup">
                    <PlanServicesPage />
                  </ul>
                </div>
                <div className='icons-menu'>
                  <NotificationsIcon />
                </div>
                <div className="dropdown user-dropdown">
                  <button className="dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <SettingsIcon />
                  </button>
                  {UserDropdownList()}
                </div>
                <Link to="https://www.demo.com/help-center" className='icons-menu' target='_blank' title='Help Center'>
                  <HelpIcon />
                </Link>
              </div>
              <div className="dropdown d-inline-block user-dropdown profile-dropdown-block">
                <button type="button" className="btn header-item user-name" id="page-header-user-dropdown" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" >
                  <img className="rounded-circle header-profile-user" src={profileDetails?.profile_url === '' ? DefultAvatar : profileDetails?.profile_url} alt="" />
                  <span className="ms-2">
                    <h5>{profileDetails?.first_name} {profileDetails?.last_name}</h5>
                    {profileDetails?.roles[0]?.name === 'sub_assign_user' ? 'Admin' : profileDetails?.roles[0]?.name?.replaceAll("_", " ")}
                  </span>
                  <i className="ri-arrow-down-s-line ms-2"></i>
                </button>
                {UserDropdownList()}
              </div>
            </div>
          </div>
        </header>
        <div className={`crawled-sidebar ${toggleCrawled ? 'is-crawled' : ''}`}>
          <div className='hover-menu-block' onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}></div>
          <div className='all-siderbar-menu'>
            <ul>
              <li onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave} className='hover-menu'><span><SearchIcons />Search</span></li>
              <li><NavLink to="/demo/projects-dashboard" onClick={handleRemoveStroge}><AllProjectIcons />all</NavLink></li>
              <li><NavLink to={"/demo/agency-dashboard"} onClick={() => handleRemoveStroge('audit-dashboard')}><AllProjectIcons />Agency Dashboard</NavLink></li>
              <li><NavLink to={"/demo/ranking-dashboard"} onClick={() => handleRemoveStroge('ranking-dashboard')}><RankingIcons />ranking</NavLink></li>

              <li><NavLink to={"/demo/audit-dashboard"} onClick={() => handleRemoveStroge('audit-dashboard')}><AuditIcons />audit</NavLink></li>
              <li><NavLink to={"/demo/backlink-dashboard"} onClick={() => handleRemoveStroge('backlink-dashboard')}><BacklinksLinkIcons />backlink</NavLink></li>
              <li>
                {(() => {
                  const path = window.location.pathname;
                  let linkPath = '';
                  if (path === `/demo/project/${id}/ins-insights`) {
                    linkPath = '/demo/instagram-dashboard';
                  } else if (path === `/demo/project/${id}/linkedin-insights`) {
                    linkPath = '/demo/linkedin-dashboard';
                  } else if (path === `/demo/project/${id}/youtube`) {
                    linkPath = '/demo/youtube-dashboard';
                  } else if (path === '/demo/instagram-dashboard') {
                    linkPath = '/demo/instagram-dashboard';
                  } else if (path === '/demo/linkedin-dashboard') {
                    linkPath = '/demo/linkedin-dashboard';
                  } else if (path === '/demo/youtube-dashboard') {
                    linkPath = '/demo/youtube-dashboard';
                  } else {
                    linkPath = '/demo/facebook-dashboard';
                  }
                  return (
                    <NavLink to={linkPath} onClick={() => handleRemoveStroge(linkPath)}>
                      <SocialMediaIcons /> social media
                    </NavLink>
                  );
                })()}
              </li>
              <li><NavLink to={"/demo/google-ads-dashboard"} onClick={() => handleRemoveStroge('google-ads-dashboard')}><GoogleAdsIcons />google ads</NavLink></li>
              <li><NavLink to={"/demo/fbmeta-dashboard"} onClick={() => handleRemoveStroge('fbmeta-dashboard')}><FBMetaAdsIcons />meta ads</NavLink></li>
              <li><NavLink to={"/demo/analytics-dashboard"} onClick={() => handleRemoveStroge('analytics-dashboard')}><AnalyticsIcons />analytics</NavLink></li>
              <li><NavLink to={"/demo/console-dashboard"} onClick={() => handleRemoveStroge('console-dashboard')}><GoogleConsoleIcons />GSC</NavLink></li>
              <li>
                <NavLink to={"/demo/chatbot"}
                  className={windowPath(['/demo/chatbot', '/demo/chatbot-project', '/demo/chatbot-project-modal']) ? 'active' : ''}
                  onClick={handleRemoveStroge1}><CaptainIcons />AI
                </NavLink>
              </li>
              <li><NavLink to={"/demo/payment"} onClick={handleRemoveStroge1}><PlansPricingIcons />payment</NavLink></li>
              <li><NavLink to={"/demo/edit-profile"}><SettingsIcons />Setting</NavLink></li>
              <li onClick={handleLogout}><span className='no-filter'><PowerIcons />sign out</span></li>
            </ul>
          </div>
        </div>
        <div className={`vertical-menu ${toggleCrawled ? 'is-crawled' : ''}`}>
          <div className="h-100">
            <div id="sidebar-menu">
              {!isMobile &&
                <button type="button" className="crawled-toggle-icon d-mobile-none" id="vertical-menu-btn" onClick={handleToggleMenu}>
                  <i className={!toggle ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'}></i>
                </button>
              }
              <ul className='project-menu-list' onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}>
                <li>
                  <NavLink to="/demo/projects-dashboard" className="menu-item" onClick={handleProjectAll}>
                    <i className="ri-home-8-line"></i>
                    <span>All Project</span>
                  </NavLink>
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
                        placeholder="Search Project"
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
                                <li key={i} className={`project-list ${item?.title === selectedProject?.title ? 'active' : ''}`}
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
              <ul className="menu-list list-unstyled menu-scroll" id="side-menu" onMouseEnter={handleMouseMenuEnter} onMouseLeave={handleMouseMenuLeave}>
                <>
                  {id ? (
                    <>
                      <li>
                        <NavLink className="menu-item" to={`/demo/project/${id}/client-dashboard`} onClick={() => handleMenuActive("client-dashboard")} ><i className="ri-article-line"></i>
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

                          <li className={(openCollapse || []).includes("seo") ? 'is_active' : ''}>
                            <a className="has-arrow" onClick={() => handleCollapse("seo")}>
                              <span>SEO</span>
                            </a>
                            <Collapse in={(openCollapse || []).includes("seo")} timeout={300}>
                              <ul className="sub-menu inner-submenu">
                                <li className={(openCollapse || []).includes("ranking") ? 'is_active' : ''}>
                                  <a type='button' className="has-arrow" onClick={() => handleCollapse("ranking")}><KeywordRankingIcons />Ranking</a>
                                  <Collapse in={(openCollapse || []).includes("ranking")} timeout={300}>
                                    <ul className="sub-menu">
                                      <li>
                                        <NavLink to={`/demo/project/${id}/summary`} onClick={() => handleMenuActive("summary")}>Summary</NavLink>
                                      </li>
                                      <li>
                                        <NavLink to={`/demo/project/${id}/detail`} onClick={() => handleMenuActive("detail")}>Detail</NavLink>
                                      </li>
                                      <li>
                                        <NavLink to={`/demo/project/${id}/report`} onClick={() => handleMenuActive("report")}>Report</NavLink>
                                      </li>
                                      <li>
                                        <NavLink to={`/demo/project/${id}/competitor`} onClick={() => handleMenuActive("competitor")}>My Competitors</NavLink>
                                      </li>
                                    </ul>
                                  </Collapse>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/seo-audit`} onClick={() => handleMenuActive("seo-audit")}><WebsiteAuditIcons />Website Audit</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/backlink`} onClick={() => handleMenuActive("backlink")}><BacklinkIcons /><span>Backlink</span></NavLink>
                                </li>
                              </ul>
                            </Collapse>
                          </li>
                          <li className={(openCollapse || []).includes("socialmedia") ? 'is_active' : ''}>
                            <a className="has-arrow" onClick={() => handleCollapse("socialmedia")}>
                              <span>Social</span></a>
                            <Collapse in={(openCollapse || []).includes("socialmedia")} timeout={300}>
                              <ul className="sub-menu">
                                <li>
                                  <NavLink to={`/demo/project/${id}/facebook-insights`} onClick={() => handleMenuActive("facebook-insights")}><FacebookIcons />Facebook</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/ins-insights`} onClick={() => handleMenuActive("ins-insights")}><img src={InstagramIcon} alt="Instagram" title="Instagram" />Instagram</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/linkedin-insights`} onClick={() => handleMenuActive("linkedin-insights")}><LinkedinIcons />LinkedIn</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/youtube`} onClick={() => handleMenuActive("youtube")}><YouTubeIcons />Youtube</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/fb-scheduling`} onClick={() => handleMenuActive("fb-scheduling")}><PlanningIcons />Scheduling</NavLink>
                                </li>
                              </ul>
                            </Collapse>
                          </li>
                          <li className={(openCollapse || []).includes("performace") ? 'is_active' : ''}>
                            <a className="has-arrow" onClick={() => handleCollapse("performace")}> <span>Paid Media</span></a>
                            <Collapse in={(openCollapse || []).includes("performace")} timeout={300}>
                              <ul className="sub-menu connections-menu">
                                <li>
                                  <NavLink to={`/demo/project/${id}/google-ads`} onClick={() => handleMenuActive("google-ads")}><GoogleAdsBigIcons />Google Ads</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/facebook`} onClick={() => handleMenuActive("facebook")}><MetaAdsBigIcons />Meta Ads</NavLink>
                                </li>
                              </ul>
                            </Collapse>
                          </li>
                          <li className={(openCollapse || []).includes("analytics") ? 'is_active' : ''}>
                            <a className="has-arrow" onClick={() => handleCollapse("analytics")}>
                              <span>Analytics & Traffic</span></a>
                            <Collapse in={(openCollapse || []).includes("analytics")} timeout={300}>
                              <ul className="sub-menu connections-menu">
                                <li>
                                  <NavLink to={`/demo/project/${id}/google-analytics`} onClick={() => handleMenuActive("google-analytics")}><GoogleAnalyticsIcons />Google Analytics</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/google-console`} onClick={() => handleMenuActive("google-console")}><GSCMenuIcons />GSC</NavLink>
                                </li>
                              </ul>
                            </Collapse>
                          </li>
                          <li className={(openCollapse || []).includes("crm") ? 'is_active' : ''}>
                            <a className="has-arrow" onClick={() => handleCollapse("crm")}>
                              <span>CRM</span>
                            </a>
                            <Collapse in={(openCollapse || []).includes("crm")} timeout={300}>
                              <ul className="sub-menu">
                                <li>
                                  <NavLink to={`/demo/project/${id}/inquiry`} onClick={() => handleMenuActive("inquiry")}>Inquiry</NavLink>
                                </li>
                                <li>
                                  <NavLink to={`/demo/project/${id}/api-documentation`} onClick={() => handleMenuActive("api-documentation")}>API</NavLink>
                                </li>
                              </ul>
                            </Collapse>
                          </li>
                        </ul>
                      </li>
                      <li className={(openCollapse || []).includes("connections") ? 'is_active' : ''}>
                        <NavLink to={`/demo/project/${id}/connections`} onClick={() => handleMenuActive("connections")} className="menu-item"><img src={ConnectionIcon} alt="connections" /> <span>Connections</span></NavLink>
                      </li>
                    </>) : ''}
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
                </>
              </ul>
            </div>
          </div>
        </div>
        {!toggle ? <div className='header-overly' onClick={handleToggleMenu}></div> : ''}
      </div >
    </>
  );
}
