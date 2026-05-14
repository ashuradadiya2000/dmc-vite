import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { deleteProject, DemoProjectDelete, ProjectOverviews } from '../../services/projects';
import { CheckSubscription, PermissionsList, calculateSum, clearProjectStorage, errorToast, menuLocalStorageset, safeBtoa } from '../../helper';
import ListTable from './components/list-table';
import { Modal, } from 'react-bootstrap';
import { useDebounce } from '../../components/debounce';
import CustomPagination from '../../components/custom-pagination';
import moment from 'moment';
import { GaMainMetrics } from '../../services/google-analytics';
import { GSearchMainReport } from '../../services/google-console';
import { GadsMainOverview } from '../../services/google-ads';
import { FacebookOverviewDashboard, FbMetaOverviewDashboard } from '../../services/facebook-meta';
import { InstaOverviewDashboard } from '../../services/instagram';
import DashboardAddProject from '../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../redux/constants/actionTypes';
import UpdateProject from '../Projects/UpdateProject';
import { LinkedinInteractions } from '../../services/linkedin';
import usePermission from '../../helper/usePermission';
import DeleteProjectModal from './DeleteModal';

export default function AllProjectsPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const [projects, setProjects] = useState([]);
  const [isUpdated, setIsUpdated] = useState(false);
  const [projectId, setProjectId] = useState("");
  const [showUpdate, setShowUpdate] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const { expired, varified } = CheckSubscription();
  const [loading, setLoading] = useState(false);
  const { userInfo } = useSelector((state) => state);
  const [searchValue, setSearchValue] = useState(null);
  const project_page = localStorage.getItem('project_page');
  const [rowParPage, setRowParPage] = useState(project_page ?? '10');
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [projectData, setProjectData] = useState([]);
  const [userModalShow, setUserModalShow] = useState(false);
  const [userSubscription, setUserSubscription] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showProjectId, setShowProjectId] = useState(false);
  const [projectUrl, setProjectUrl] = useState(null);
  const [projectUrlInput, setProjectUrlInput] = useState(null);
  const project_modal = localStorage.getItem('project_modal');
  const project_modal_off = localStorage.getItem('project_modal_off');
  const [showPlanModal, setShowPlanModal] = useState(false);
  const signup_email = atob(localStorage.getItem('signup_email'));
  const isNewUser = localStorage.getItem('isNewUser');
  const [dataLoading, setDataLoading] = useState(false);
  const [sortValue, setSortValue] = useState(null);
  const [columnValue, setColumnValue] = useState(null);

  useEffect(() => {
    if (userInfo?.userInfo?.user_sub_details?.length === 0) {
      if (isNewUser === true || signup_email === userInfo?.userInfo?.email) {
        setShowPlanModal(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  const handleCloseAdd = () => {
    setShowAdd(false);
    localStorage.removeItem('project_modal');
  }
  useEffect(() => {
    if (project_modal) {
      setShowAdd(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project_modal]);

  useEffect(() => {
    localStorage.setItem("menu_item", 'client-dashboard');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  const handleCloseUpdate = () => setShowUpdate(false);

  const handleShowUpdate = (id) => {
    setProjectId(id);
    setShowUpdate(true);
  };

  const controller = new AbortController();

  useEffect(() => {
    if (expired && varified && userInfo?.userInfo?.is_active == 1) {
      localStorage.setItem('project_page', project_page ?? '10');
      // fetchProject();
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified, isUpdated, dateList, project_modal_off]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const { data, status } = await ProjectOverviews(rowParPage, '', '', '', '');
      if (status === 200) {
        setProjects(data?.data);
        // fetchData(data?.data?.data);
        setProjectData(data?.data?.data);
        localStorage.removeItem('project_modal_off');
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setUserSubscription(error?.response?.data?.subscription_expiry);
      errorToast(error);
    }
  };

  const handleChangePage = async (label) => {
    setProjects([]);
    setProjectData([]);
    setSearchValue(null);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await ProjectOverviews(rowParPage ?? "10", '', label, '', '');
        if (status === 200) {
          setProjects(data?.data);
          fetchData(data?.data?.data);
          setProjectData(data?.data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const handleShowRowParPage = async (val) => {
    setProjects([])
    setProjectData([]);
    setSearchValue(null);
    localStorage.setItem('project_page', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await ProjectOverviews(val, searchValue, '', '', '')
      if (status === 200) {
        setProjects(data?.data);
        await fetchData(data?.data?.data);
        setProjectData(data?.data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery?.length >= 2) {
      setProjects([]);
      setProjectData([]);
      handleSearchProject(searchQuery);
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const handleSearchProject = async (e) => {
    try {
      if (e) {
        setSearchValue(e);
        const { status, data } = await ProjectOverviews(rowParPage ?? "10", e, '', '', '');
        if (status === 200) {
          setProjects(data?.data);
          fetchData(data?.data?.data);
          setProjectData(data?.data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      setProjects([]);
      setProjectData([]);
      // fetchProject();
    }
    setSearchValue(e.target.value);
  };

  const fetchData = async (list) => {
    if (userSubscription === false) {
      const reporting = localStorage.getItem('ga_or_gsc');
      const paidAds = localStorage.getItem('paid_ads');
      const social_media_profiles = localStorage.getItem('social_media_profiles');
      try {
        setDataLoading(true);
        for (let index = 0; index < list.length; index++) {
          const item = list[index];
          if (item?.is_ga4 === 1 || item?.is_gsc === 1 || item?.is_g_ads === 1 || item?.is_fb_ads === 1 || item?.is_insight_fb === 1 || item?.is_insight_insta === 1 || item?.is_linkedin === 1) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            if (hasPermissions(['google_analytics']) && item?.is_ga4 === 1 && item?.project_con_token?.ga_account_id && item?.project_con_token?.ga_property_id && reporting == 'true') {
              if (controller.signal.aborted) { break; }
              if (item?.project_con_token?.ga_property_id) {
                try {
                  const formData = new FormData();
                  formData.append('propertyId', item?.project_con_token?.ga_property_id);
                  formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
                  formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
                  formData.append('projectId', item?.id);
                  const { data: metricsDataResponse, status: metricsDataStatus } = await GaMainMetrics(formData, controller);
                  if (metricsDataStatus === 200) {
                    const updatedList = [...list];
                    updatedList.forEach((el) => {
                      if (el?.id === item?.id) {
                        el.cur_totalUsers = metricsDataResponse?.data?.currentMetrics?.totalUsers ?? 0;
                        el.prev_totalUsers = metricsDataResponse?.data?.previousMetrics?.totalUsers ?? 0;
                      }
                    });
                    setTimeout(() => {
                      setProjectData(updatedList);
                    }, 300);
                  }
                } catch (error) {
                  updatedList[index].ga4_err_msg = error?.response?.data?.message;
                }
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['gsc']) && item?.is_gsc === 1 && item?.project_con_token?.gs_site_url && reporting == 'true') {
              try {
                const formData = new FormData();
                formData.append('siteUrl', item?.project_con_token?.gs_site_url);
                formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
                formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
                const { data: metricsDataResponse, status: metricsDataStatus } = await GSearchMainReport(item?.id, formData, controller);
                if (metricsDataStatus === 200) {
                  const cur_clickSum = calculateSum(metricsDataResponse?.data?.currentGSCData?.map(el => el?.clicks));
                  const prev_clickSum = calculateSum(metricsDataResponse?.data?.prevGSCData?.map(el => el?.clicks));
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.cur_click = cur_clickSum ?? 0;
                      el.prev_click = prev_clickSum ?? 0;
                      el.gs_site_url = item?.project_con_token?.gs_site_url ?? '-';
                    }
                  });
                  setTimeout(() => {
                    setProjectData(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].gsc_err_msg = error?.response?.data?.message;
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['google_ads']) && item?.is_g_ads === 1 && item?.project_con_token?.g_ads_customer_id !== null && item?.project_con_token?.g_ads_manager_id !== null && item?.id && paidAds == 'true') {
              try {
                const payload = {
                  project_id: item?.id,
                  customer_id: item?.project_con_token?.g_ads_customer_id,
                  manager_id: item?.project_con_token?.g_ads_manager_id,
                  date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
                }
                const { data, status } = await GadsMainOverview(payload, controller);
                if (status === 200) {
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.gads_account_name = data?.curr_data?.account_name ?? '-';
                      el.curr_score = data?.curr_data?.optimization_score ?? 0;
                      el.pre_score = data?.pre_data?.optimization_score ?? 0;
                      el.gcurr_clicks = data?.curr_data?.clicks ?? 0;
                      el.gpre_clicks = data?.pre_data?.clicks ?? 0;
                      el.gcurr_cpc = data?.curr_data?.cpc ?? 0;
                      el.gpre_cpc = data?.pre_data?.cpc ?? 0;
                      el.gcurr_conv = data?.curr_data?.conv ?? 0;
                      el.gpre_conv = data?.pre_data?.conv ?? 0;
                      el.gcurr_interactions = data?.curr_data?.interactions ?? 0;
                      el.gpre_interactions = data?.pre_data?.interactions ?? 0;
                    }
                  });
                  setTimeout(() => {
                    setProjectData(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].gad_err_msg = error?.response?.data?.message;
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['facebook_ads']) && item?.is_fb_ads === 1 && item?.project_con_token?.fb_acc_id !== null && item?.id && paidAds == 'true') {
              if (item?.project_con_token?.fb_acc_id) {
                try {
                  const payload = {
                    project_id: item?.id,
                    account_id: item?.project_con_token?.fb_acc_id,
                    date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
                  }
                  const { data, status } = await FbMetaOverviewDashboard(payload, controller);
                  if (status === 200) {
                    const updatedList = [...list];
                    updatedList.forEach((el) => {
                      if (el?.id === item?.id) {
                        el.fb_meta_account_name = data?.data?.curr_data?.name ?? '-';
                        el.curr_impressions = data?.data?.curr_data?.impressions ?? 0;
                        el.pre_impressions = data?.data?.pre_data?.impressions ?? 0;
                        el.curr_clicks = data?.data?.curr_data?.clicks ?? 0;
                        el.pre_clicks = data?.data?.pre_data?.clicks ?? 0;
                        el.curr_spend = data?.data?.curr_data?.spend ?? 0;
                        el.pre_spend = data?.data?.pre_data?.spend ?? 0;
                        el.account_currency = data?.data?.curr_data?.account_currency ?? '';
                      }
                    });
                    setTimeout(() => {
                      setProjectData(updatedList);
                    }, 300);
                  }
                } catch (error) {
                  updatedList[index].fb_err_msg = error?.response?.data?.message;
                }
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['facebook']) && item?.is_insight_fb === 1 && item?.project_con_token?.fb_insight_id !== null && item?.id && social_media_profiles == 'true') {
              try {
                const payload = {
                  project_id: item?.id,
                  page_id: item?.project_con_token?.fb_insight_id,
                  access_token: item?.project_con_token?.fb_insight_token,
                  date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
                }
                const { data, status } = await FacebookOverviewDashboard(payload, controller);
                if (status === 200) {
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.fb_account_name = data?.curr_data?.name;
                      el.curr_posts = data?.curr_data?.insight?.posts ?? 0;
                      el.pre_posts = data?.pre_data?.insight?.posts ?? 0;
                      el.fb_followers = data?.pre_data?.followers_count ?? 0;
                    }
                  });
                  setTimeout(() => {
                    setProjectData(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].fb_err_msg = error?.response?.data?.message;
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['instagram']) && item?.is_insight_insta && item?.project_con_token?.insta_acc_id !== null && item?.id && social_media_profiles == 'true') {
              try {
                const payload = {
                  project_id: item?.id,
                  account_id: item?.project_con_token?.insta_acc_id,
                  date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
                }
                const { data, status } = await InstaOverviewDashboard(payload, controller);
                if (status === 200) {
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.insta_account_name = data?.curr_data?.username;
                      el.insta_posts = data?.curr_data?.posts ?? 0;
                      el.insta_followers = data?.curr_data?.total_followers ?? 0;
                    }
                  });
                  setTimeout(() => {
                    setProjectData(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].insta_err_msg = error?.response?.data?.message;
              }
            }

            if (controller.signal.aborted) { break; }
            if (hasPermissions(['linkedin']) && item?.is_linkedin && item?.project_con_token?.linkedin_page_id !== null && item?.id && social_media_profiles == 'true') {
              try {
                const { data, status } = await LinkedinInteractions(item?.id, moment(dateList?.start).format('YYYY-MM-DD'), moment(dateList?.end).format('YYYY-MM-DD'), item?.project_con_token?.linkedin_page_id, controller);
                if (status === 200) {
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.curr_followers = data?.data?.current?.organic_count + data?.data?.current?.paid_count ?? 0;
                      el.pre_followers = data?.data?.pre?.organic_count + data?.data?.pre?.paid_count ?? 0;
                    }
                  });
                  setTimeout(() => {
                    setProjectData(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].linkedin_err_msg = error?.response?.data?.message;
              }
            }
            if (controller.signal.aborted) { break; }
          } else {
            setProjectData(list);
          }
        }
        setDataLoading(false);
      } catch (error) {
        setDataLoading(false);
      }
    }
  };

  const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));
  const handleKeywordRankingNavigation = (obj) => {
    const menu_item = localStorage.getItem('menu_item');
    localStorage.setItem('toggle_menu', true);
    localStorage.setItem('table_name', btoa(obj?.id));
    localStorage.setItem('project_title', safeBtoa(obj?.title));
    if (obj?.is_demo) {
      localStorage.setItem('demo_account', obj?.is_demo);
    } else {
      localStorage.removeItem('demo_account');
    }
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false } });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null } });
      menuLocalStorageset();
      localStorage.setItem('project_name', btoa(obj?.url));
      localStorage.setItem('chart_active', 'average');
      localStorage.setItem('seo_available', obj?.is_seo_available);
      if (obj?.is_seo_available == 1) {
        const crawl_limit = [{ value: obj?.seo_crawl_limit, label: obj?.seo_crawl_limit }];
        localStorage.setItem("selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("selected_limit");
      }
      localStorage.setItem('seo_audit_available', obj?.seo_status);
      if (obj?.seo_status == 1) {
        const crawl_limit = [{ value: obj?.seo_limit, label: obj?.seo_limit }];
        localStorage.setItem("audit_selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("audit_selected_limit");
      }
      clearProjectStorage();
      if (hasValidPermission) {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      } else {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      }
    } else {
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const handleShowDeleteModal = (item) => {
    setProjectUrl(item);
    setShowProjectId(item?.id);
    setShowProjectModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setProjectUrlInput(null);
  }
  const handleDeleteProject = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = projectUrl?.is_demo === true ? await DemoProjectDelete() : await deleteProject(showProjectId);
      if (status === 200) {
        const list = [...projectData];
        const updatedData = list?.filter(item => item?.id !== showProjectId);
        setProjectData(updatedData);
        toast.success(data?.message);
        handleCloseDeleteModal();
        setProjectUrlInput('');
        setProjectUrl('');
        setShowProjectId('');
        localStorage.removeItem('project_name');
        navigate(window.location.pathname + '?checkproject=1&checkuser=1&checkplanservices=1')
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  };

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const handleSorting = async () => {
    setProjectData([]);
    try {
      setLoading(true);
      const { status, data } = await ProjectOverviews(rowParPage ?? "10", '', '', sortValue?.toUpperCase(), columnValue);
      if (status === 200) {
        setProjects(data?.data);
        fetchData(data?.data?.data);
        setProjectData(data?.data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }
  useEffect(() => {
    if (sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue])
  return (
    <>
      <div className="all-project-dashboard" style={{ '--boxWidth': windowSize ? `${windowSize.width}px` : '', }} >
        <ListTable
          projectData={projectData}
          handleShowAdd={handleShowAdd}
          loading={loading}
          searchValue={searchValue}
          handleSearchChange={handleSearchChange}
          setDateList={setDateList}
          handleKeywordRankingNavigation={handleKeywordRankingNavigation}
          handleShowDeleteModal={handleShowDeleteModal}
          dataLoading={dataLoading}
          setSortValue={setSortValue}
          setColumnValue={setColumnValue}
          setProjectData={setProjectData}
          currentPage={projects?.current_page}
          lastPage={projects?.last_page}
        />
      </div>
      <div className='row g-3 align-items-center mt-1'>
        <div className='col'>
          <div className='show-pagination-block'>
            <select className="form-control form-select" disabled={dataLoading} value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="0">Show All</option>
            </select>
          </div>
        </div>
        <div className='col-md-8'>
          <CustomPagination data={projects} handleChangePage={handleChangePage} disabled={dataLoading} all_dashboard={true} />
        </div>
      </div>
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject setIsUpdated={setIsUpdated} setShowAdd={setShowAdd} setUserModalShow={setUserModalShow} all_project={true} />
          </div>
        </>
      </Modal>
      {showAdd && <UserDashboardAssignProject
        setUserModalShow={setUserModalShow}
        userModalShow={userModalShow}
        all_project_user={true}
        setShowAdd={setShowAdd}
      />}
      <Modal show={showUpdate} onHide={handleCloseUpdate} size="xl" centered className='project-modal add-user-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4 className='mb-0'>Update Project Details</h4>
                  <div className='close-icon' onClick={handleCloseUpdate}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <div className='modal-card-body p-4'>
                  <UpdateProject
                    setIsUpdated={setIsUpdated}
                    projectId={projectId}
                    setShowUpdate={setShowUpdate}
                    project_page={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
      <DeleteProjectModal
        show={showProjectModal}
        onHide={handleCloseDeleteModal}
        handleDeleteProject={handleDeleteProject}
        deleteloading={deleteloading}
        setProjectUrlInput={setProjectUrlInput}
        projectUrlInput={projectUrlInput}
        projectUrl={projectUrl}
      />
    </>
  );
}
