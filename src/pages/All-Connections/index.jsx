import { useEffect, useState } from 'react'
import { connectionsData, } from './list-data';
import { Modal, Spinner } from 'react-bootstrap';
import { GoogleAuthConnect } from '../../services/google-analytics';
import { GSCAuthConnect } from '../../services/google-console';
import { FbMetaConnect } from '../../services/facebook-meta';
import { InstaConnect } from '../../services/instagram';
import AuditCrawlingPopup from '../WebsiteAudit/audit-crawling-popup';
import { GoogleConnect, GoogleConnectLogin } from '../../services/google-ads';
import { ProjectAllConnection } from '../../services/projects';
import { CreateProjectBtn, errorToast, isArrayValid, LoadingMessage, navigateApiCall, ProjectSettingBtn, safeBtoa } from '../../helper';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AdsAnalyticsIcon, ConnectedIconsSucces, LimitCard, SeoIcon, ServicesIcon, SocialMediaIcon, StarIcon, ToolsIcon } from '../../components/icons/icons';
import { useSelector } from 'react-redux';
import { LinkedinConnect } from '../../services/linkedin';
import BacklinkCrawlingPopup from '../Backlink/crawling-popup';
import AddProjectPage from '../AddProjectForm';
import { YoutubeConnect } from '../../services/youtube';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import DesconnectBtn from './desconnect';
import SearchSelect from '../../components/select';
import { components } from 'react-select';
import ProjectSettingModal from '../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../components/project-user-modal';

const AllConnections = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { role } = useSelector((state) => state?.user);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingToken, setLoadingToken] = useState(null);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [showBacklink, setShowBacklink] = useState(false);
  const handleBacklinkClose = () => setShowBacklink(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [connectionToken, setConnectionToken] = useState("");
  const [filteredConnections, setFilteredConnections] = useState([]);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [exitLimit, setExitLimit] = useState(null);
  const handleConnectClose = () => setExitLimit(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const [selectServices, setSelectServices] = useState({ value: "tools", label: "Tools", icons: <ToolsIcon /> });
  const new_project_setup = localStorage.getItem('new_project_setup');
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  useEffect(() => {
    if (isArrayValid(connectionsData)) {
      const connectionsArrList = isArrayValid(connectionsData)?.map(item => ({
        ...connectionToken,
        ...item
      }));
      const filteredArray = isArrayValid(connectionsArrList)?.filter((item) => {
        const requiredPermissions = [item?.permissions, item?.view_permissions];
        return requiredPermissions.some((permission) => userPermissions?.includes(permission));
      });
      setFilteredConnections(filteredArray);
    }
  }, [connectionsData, connectionToken, searchQuery]);

  const handleCloseUpdate = () => {
    localStorage.removeItem("setup_project");
    setShowUpdate(false);
    setLoadingToken(null);
  };

  useEffect(() => {
    if (new_project_setup === "true") {
      navigate(window.location.pathname + `?checkproject=1`);
      setTimeout(() => {
        navigate(window.location.pathname)
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [new_project_setup]);

  useEffect(() => {
    if (id) {
      if (new_project_setup === "true") {
        navigateApiCall(navigate, { checkuser: 1 });
      }
      FetchAllConnection(atob(id));
      localStorage.removeItem('payment_info');
      setTimeout(() => {
        localStorage.removeItem('new_project_setup')
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isUpdated]);

  const FetchAllConnection = async (projectId) => {
    try {
      const { data, status } = await ProjectAllConnection(projectId);
      if (status === 200) {
        setConnectionToken({
          project_name: data?.data?.title,
          ...data?.data,
        });
        if (data?.data?.is_ranking_setup === 0) {
          localStorage.setItem('project_url', false)
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const renderConnectButton = (item, index) => {
    return (
      <button
        className='btn btn-sm btn-secondary'
        onClick={() => GetConnect(item, index)}
        disabled={item?.status_name === 'keyword_setup' ? !userPermissions?.includes(item?.permissions) || !userPermissions?.includes('add_project') : !userPermissions?.includes(item?.permissions) || item?.status_name === loadingToken}
      >
        <i className="ri-add-fill"></i>Connect {item?.status_name === loadingToken && <Spinner className="ms-2" size='sm' />}
      </button>
    )
  };

  const statusTokenMap = {
    "keyword_setup": "is_ranking_setup",
    "google_analytics": "is_ga4",
    "google_console": "is_gsc",
    "website_audit": "seo_status",
    "google_ads": "is_g_ads",
    "meta_ads": "is_fb_ads",
    "facebook": "is_insight_fb",
    "instagram": "is_insight_insta",
    "backlink": "backlink_status",
    "linkedin": "is_linkedin",
    "youtube": "is_youtube"
  };

  const decConnectButton = (item) => {
    const tokenKey = statusTokenMap[item?.status_name];
    const isConnected = [1, 2].includes(connectionToken[tokenKey]);
    return (
      <>
        {isConnected && <button className='btn btn-sm btn-primary btn-connected me-2' onClick={() => GetconnectedBtn(item)}><ConnectedIconsSucces /> Connected</button>}
        {!['keyword_setup', 'website_audit', 'backlink'].includes(item?.status_name) &&
          isConnected && <DesconnectBtn
            item={item}
            FetchAllConnection={FetchAllConnection}
          />
        }
      </>
    )
  }

  const renderConnectionItems = (items) => {
    return items?.map((item, index) => {
      const ExitLimitLoading = exitLimit === index;
      const tokenKey = statusTokenMap[item?.status_name];
      const isConnected = tokenKey && connectionToken[tokenKey] === 0 || connectionToken[tokenKey] === false;

      return (
        userPermissions?.includes(item?.permissions) || userPermissions?.includes(item?.view_permissions) ? <div className='col-sm-6 col-md-4 col-xl-3' key={index}>
          <div className={`connection-item-list ${selectServices?.value === "services" ? 'services-connection-card' : ''}`}>
            <div className='connection-image'>
              {selectServices?.value === "services" ?
                <img src={require(`../../assets/images/connections/${item?.imgSrc}`)} alt={item?.title} />
                :
                <img src={require(`../../assets/images/connections/${item?.iconSrc}`)} alt={item?.title} />
              }
            </div>
            <div className='connection-text'>
              <h5>{item?.title}</h5>
              {selectServices?.value === "tools" && <div className='dec-text'>{item?.dec}</div>}
              <div className='action-btn-block connections-page'>
                {role === 'super_admin' ? (
                  <div className="alert alert-warning justify-content-center mb-0" role="alert">
                    The {item?.title} accounts are still awaiting integration. Let's Connect
                  </div>
                ) : (<>
                  {item?.status_name === "website_audit" ? (
                    <>
                      {connectionToken?.seo_status === 0 ?
                        renderConnectButton(item, index) : item?.seo_status == 1 || item?.seo_status == 3 ? <span className='crawling-process d-inline-flex'>{item?.seo_status == 1 ? 'Crawling...' : item?.seo_status == 3 && 'ReCrawling...'} <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : decConnectButton(item)}
                    </>
                  ) : <>
                    {
                      item?.status_name === "backlink" ? (
                        <>
                          {connectionToken?.backlink_status === 0 ?
                            renderConnectButton(item, index) : item?.backlink_status == 2 ? <span className='crawling-process d-inline-flex'> Crawling... <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : decConnectButton(item)}
                        </>
                      ) : isConnected ? (
                        renderConnectButton(item, index)
                      ) : (
                        decConnectButton(item)
                      )
                    }
                  </>}
                </>)}
                {userInfo?.parent_id ?
                  <ConnectAdminModal
                    show={exitLimit}
                    onHide={handleConnectClose}
                  /> :
                  ExitLimitLoading ? <LimitCard onClose={setExitLimit} /> : ''
                }
              </div>
            </div>
          </div>
        </div> : ''
      );
    });
  };

  const GetconnectedBtn = async (item) => {
    if (connectionToken?.is_ranking_setup === 1 && item?.status_name === "keyword_setup") {
      navigate(`/project/${id}/detail`);
    } else if (connectionToken?.seo_status === 2 && item?.status_name === "website_audit") {
      navigate(`/project/${id}/seo-audit`);
    } else if (connectionToken?.backlink_status === 1 && item?.status_name === "backlink") {
      navigate(`/project/${id}/backlink`);
    } else if (connectionToken?.is_ga4 === 1 && item?.status_name === "google_analytics") {
      navigate(`/project/${id}/google-analytics`);
    } else if (connectionToken?.is_gsc === 1 && item?.status_name === "google_console") {
      navigate(`/project/${id}/google-console`);
    } else if (connectionToken?.is_g_ads === 1 && item?.status_name === "google_ads") {
      navigate(`/project/${id}/google-ads`);
    } else if (connectionToken?.is_fb_ads === 1 && item?.status_name === "meta_ads") {
      navigate(`/project/${id}/facebook`);
    } else if (connectionToken?.is_insight_fb === 1 && item?.status_name === "facebook") {
      navigate(`/project/${id}/facebook-insights`);
    } else if (connectionToken?.is_insight_insta === 1 && item?.status_name === "instagram") {
      navigate(`/project/${id}/ins-insights`);
    } else if (connectionToken?.is_linkedin === 1 && item?.status_name === "linkedin") {
      navigate(`/project/${id}/linkedin-insights`);
    } else if (connectionToken?.is_youtube === 1 && item?.status_name === "youtube") {
      navigate(`/project/${id}/youtube`);
    }
  }

  const GetConnect = async (item, index) => {
    const statusKey = item?.status_name;
    const rank_tracker = localStorage.getItem('rank_tracker');
    const website_audit = localStorage.getItem('website_audit');
    const paid_ads = localStorage.getItem('paid_ads');
    const ga_or_gsc = localStorage.getItem('ga_or_gsc');
    const social_media_profiles = localStorage.getItem('social_media_profiles');
    const backlink_expiry = localStorage.getItem('backlink_expiry');

    if (connectionToken?.is_ranking_setup === 0 && statusKey === "keyword_setup") {
      if (rank_tracker === 'true') {
        localStorage.setItem("connect_setup_project", true);
        localStorage.setItem("setup_project", false);
        localStorage.removeItem("ranking_dashboard");
        localStorage.setItem('update_project', true)
        localStorage.setItem('ranking_project', true);
        setShowUpdate(true);
      } else {
        navigate(`/ranking-dashboard`);
      }
    }

    if (connectionToken?.seo_status === 0 && statusKey === "website_audit") {
      if (website_audit === 'true') {
        setShow(true);
        setLoadingToken(null);
      } else {
        navigate(`/audit-dashboard`);
      }
    }

    if (connectionToken?.backlink_status === 0 && statusKey === "backlink") {
      if (backlink_expiry === 'true') {
        setShowBacklink(true);
        setLoadingToken(null);
      } else {
        navigate(`/backlink-dashboard`);
      }
    }

    if (connectionToken?.is_ga4 === 0 && statusKey === "google_analytics") {
      if (ga_or_gsc === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await GoogleAuthConnect();
          if (status === 200) {
            localStorage.setItem('page_url', btoa('google-analytics'));
            window.location.href = data?.data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.data?.hasLimitOver === true) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/analytics-dashboard`);
      }
    }

    if (connectionToken?.is_gsc === 0 && statusKey === "google_console") {
      if (ga_or_gsc === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await GSCAuthConnect();
          if (status === 200) {
            localStorage.setItem('page_url', btoa('google-console'));
            window.location.href = data?.data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.data?.hasLimitOver === true) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/console-dashboard`);
      }
    }

    if (connectionToken?.is_g_ads === 0 && statusKey === "google_ads") {
      if (paid_ads === 'true') {
        let token;
        try {
          setLoadingToken(statusKey);
          const loginPayload = {
            username: atob(id),
            password: "123456",
          };
          const { data: loginData, status: loginStatus } = await GoogleConnectLogin(loginPayload);
          if (loginStatus === 200) {
            token = loginData?.token;
          }
        } catch (error) {
          errorToast(error);
          return null;
        }
        try {
          setExitLimit(false);
          localStorage.setItem('google_token', token);
          var { data, status } = await GoogleConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'google_ads');
          if (status === 200) {
            localStorage.setItem('table_name', btoa(item?.id));
            localStorage.setItem('project_title', safeBtoa(item?.title));
            localStorage.setItem('page_url', btoa('google-ads'));
            window.location.href = data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/google-ads-dashboard`);
      }
    }

    if (connectionToken?.is_fb_ads === 0 && statusKey === "meta_ads") {
      if (paid_ads === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb_meta');
          if (status === 200) {
            localStorage.setItem('fbpage_url', btoa('facebook'));
            window.location.href = data?.data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/fbmeta-dashboard`);
      }
    }

    if (connectionToken?.is_insight_fb === 0 && statusKey === "facebook") {
      if (social_media_profiles === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb');
          if (status === 200) {
            localStorage.setItem('fbpage_url', btoa('facebook-insights'));
            window.location.href = data?.data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/facebook-dashboard`);
      }
    }

    if (connectionToken?.is_insight_insta === 0 && statusKey === "instagram") {
      if (social_media_profiles === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await InstaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'insta');
          if (status === 200) {
            localStorage.setItem('fbpage_url', btoa('ins-insights'));
            window.location.href = data?.data;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/instagram-dashboard`);
      }
    }

    if (connectionToken?.is_linkedin === 0 && statusKey === "linkedin") {
      if (social_media_profiles === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await LinkedinConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'linkedin');
          if (status === 200) {
            localStorage.setItem('fbpage_url', btoa('linkedin-insights'));
            window.location.href = data?.url;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/linkedin-dashboard`);
      }
    }

    if (connectionToken?.is_youtube === 0 && statusKey === "youtube") {
      if (social_media_profiles === 'true') {
        try {
          setExitLimit(false);
          setLoadingToken(statusKey);
          var { data, status } = await YoutubeConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'youtube');
          if (status === 200) {
            localStorage.setItem('fbpage_url', btoa('youtube'));
            window.location.href = data?.url;
            setLoadingToken(statusKey);
          }
        } catch (error) {
          setLoadingToken(null);

          if (error?.response?.status === 406) {
            setExitLimit(index);
            if (!userInfo?.parent_id) {
              setTimeout(() => {
                setExitLimit(false);
              }, 3000);
            }
          } else {
            errorToast(error);
          }
        }
      } else {
        navigate(`/youtube-dashboard`);
      }
    }
  }

  useEffect(() => {
    const filtered = connectionsData.filter(item =>
      item?.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredConnections(filtered);
  }, [searchQuery])

  const iconsList = {
    'Ads & Analytics': <AdsAnalyticsIcon />,
    'Social Media': <SocialMediaIcon />,
    'SEO': <SeoIcon />
  }

  const servicesList = [
    { value: "services", label: "Services", icons: <ServicesIcon /> },
    { value: "tools", label: "Tools", icons: <ToolsIcon /> }
  ]

  const CustomOption = (props) => {
    const { isSelected, isFocused, data } = props;
    const isBoth = isSelected && isFocused;
    return (
      <components.Option {...props} className={`custom-option ${isSelected ? 'selected' : ''} ${isFocused ? 'focused' : ''} ${isBoth ? 'selected-focused' : ''}`}>
        <div className="item-name">
          {data?.icons} <span>{data?.label}</span>
        </div>
      </components.Option>
    );
  };
  return (
    <>
      <div className='connection-page-wrapper'>
        <div className='service-title-block'>
          <div className='title-list-block'>
            <h2 className='mb-0'><div className='text'>Welcome <span>{userInfo?.first_name ? userInfo?.first_name : ''}!</span></div> <StarIcon /></h2>
            <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
            <ProjectSettingBtn handleShow={setCreateProject} />
          </div>
          <p>Unlock the full potential of DM Cockpit by seamlessly linking your Google Analytics, Google Search Console, Social Media profiles, Meta Ads, and Google Ads. This one-time setup gives you deeper insights, smarter automation, and a major edge in your digital strategy. Don't skip it' your future results (and your future self) will thank you.</p>
        </div>
        <div className='card connection-card-body'>
          <div className='title-list-block mb-4 main-title-block'>
            <h5 className='mb-0'>Supercharge DM Cockpit - Connect Your Accounts Now</h5>
            <div className="searchbar-block ms-auto">
              <input
                type="search"
                placeholder="Search"
                className="form-control"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <SearchSelect
              className="servies-dropdown"
              options={servicesList || []}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              placeholder="Select servies"
              value={selectServices ?? ''}
              components={{ Option: CustomOption }}
              onChange={(obj) => {
                setSelectServices(obj);
              }}
            />
          </div>
          {loading ? <LoadingMessage /> : (
            <>
              {filteredConnections && filteredConnections?.length > 0 ? (
                selectServices?.value === "services" ? <>
                  {['SEO', 'Ads & Analytics', 'Social Media']?.map((category) => (
                    filteredConnections.some(item => item?.category === category) && (
                      <div className='connection-items' key={category}>
                        <div className='title-list-block'>
                          <h5>{iconsList[category]}{category}</h5>
                        </div>
                        <div className='row g-3'>
                          {renderConnectionItems(filteredConnections?.filter(item => item?.category === category))}
                        </div>
                      </div>
                    )
                  ))}
                </>
                  :
                  <div className='row g-3'>
                    {['SEO', 'Ads & Analytics', 'Social Media']?.map((category) => (
                      filteredConnections.some(item => item?.category === category) && (
                        renderConnectionItems(filteredConnections?.filter(item => item?.category === category))
                      )
                    ))}
                  </div>
              ) : (
                <div className="google-loading">No Data Found</div>
              )}
            </>
          )}

        </div>

        <div className='card need-help-block mb-0 connection-card-body'>
          <div className='title-list-block mb-4'>
            <h5 className='mb-0'><img src={require("../../assets/images/help.png")} alt="" /> Need Help?</h5>
            <Link to="https://www.dmcockpit.com/help-center" target='_blank' className='ms-auto view-all-link'>View All Videos <i className="ri-arrow-right-s-line font-size-18"></i></Link>
          </div>
          <div className='row g-3 mb-4'>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/HGNG4eKEYo8?si=G2rJXngO0yUSILxD" title="YouTube video player"> </iframe>
                  {/* <div className='play-icon'></div> */}
                </div>
                <div className='card-content'>
                  <h6>Getting Started</h6>
                  <div className='sort-dec'>Learn how to sign up for an account on DM Cockpit.</div>
                </div>
              </div>
            </div>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/1_SyrrQ2UZA?si=PbnT2swcAJFUFLW9" title="YouTube video player"> </iframe>
                  {/* <div className='play-icon'></div> */}
                </div>
                <div className='card-content'>
                  <h6>Conducting Keyword Research</h6>
                  <div className='sort-dec'>Learn how to conduct Keyword Research on DM Cockpit.</div>
                </div>
              </div>
            </div>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/rsl0ioYtSaY?si=RcjvfzdM4xfwbkV7" title="YouTube video player"> </iframe>
                  {/* <div className='play-icon'></div> */}
                </div>
                <div className='card-content'>
                  <h6>Adding Competitor's Website</h6>
                  <div className='sort-dec'>Learn how to Add Competitor's Website on DM Cockpit.</div>
                </div>
              </div>
            </div>
          </div>
          <div className='text-center'>
            <button className='btn btn-sm btn-gray' onClick={() => window.open('https://www.dmcockpit.com/help-center', '_blank')}>Load More <i className="ri-arrow-right-s-line font-size-18"></i></button>
          </div>
        </div>
      </div>
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered>
        <div className="modal-header ghead">
          <h5 className="modal-title"> Connect Site Audit</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <AuditCrawlingPopup
            setShow={setShow}
            setIsUpdated={setIsUpdated}
            connectionPage={true}
          />
        </div>
      </Modal>
      <Modal show={showBacklink} onHide={handleBacklinkClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">Backlink Analysis</h5>
          <button type="button" className="btn-close" onClick={handleBacklinkClose}></button>
        </div>
        <div className='modal-body'>
          <BacklinkCrawlingPopup
            setShow={setShowBacklink}
            connectionPage={true}
            setIsUpdated={setIsUpdated}
          />
        </div>
      </Modal>
      <Modal show={showUpdate} onHide={handleCloseUpdate} size="xl" centered className='project-modal add-user-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setShowUpdate}
              setIsUpdated={setIsUpdated}
              connection_page={true}
            />
          </div>
        </>
      </Modal>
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

export default AllConnections