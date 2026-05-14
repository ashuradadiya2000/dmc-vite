import React, { useEffect, useState } from 'react'
import moment from 'moment';
import DashboardAddProject from '../../components/dashbord-add-project';
import { Modal } from 'react-bootstrap';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import { AddProjectBtn, calculateSum, clearProjectStorage, errorToast, isArrayValid, menuLocalStorageset, safeBtoa, SHEET_ID } from '../../helper';
import AgencyProjectOverview from './components/agency-project-overview';
import ProjectHealth from './components/project-health';
import { NewVsLostRevenueProgress, RevenueOverview } from './components/revenue-overview';
import RevenueServices from './components/revenue-services';
import ProjectServices from './components/project-services';
import UnassignedRevenue from './components/unassigned-revenue';
import TeamProjectInsight from './components/team-project-insight';
import ProjectAnalytics from './components/project-analytics';
import { AgencyDetails, GetAgProjectHealth, GetAgProjectOverview, GetAgRevenue, GetAgUnassignedRevenue, GetHealthProjects, GetProjectsRevenueServices, GetRecProjects, GetRevenueServices, GetTeamProject } from '../../services/agency-dashboard';
import { exportToGoogleSheet, handleApiCall, initGoogleApi } from './defultdata';
import ProjectChartPage from './components/project-chart-page';
import MainTable from './components/main-table';
import AgencyNewDateRangePicker from './datepicker/agency-datepicker';
import AvatarImg from "../../assets/images/default-avatar.png";
import RevenueModal from './components/revenue-modal';
import RecurringProjectsModal from './components/recurring-projects-modal';
import MainCardList from './maincard';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useLocation, useNavigate } from 'react-router-dom';
import UpcomingRevenue from './components/upcoming-revenue';
import { useDispatch, useSelector } from 'react-redux';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../redux/constants/actionTypes';
import SubscriptionsBannerPage from './components/subscriptions-banner';
import QuestionsPage from '../QuestionsScreen';

const AgencyDashboardPageSection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions, role } = useSelector((state) => state?.user);
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const defultDate = moment().startOf("month").toDate();
  const end = moment().subtract(0, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [dateRange, setDateRange] = useState({ value: "THIS_MONTH", label: "This month" });
  const [customDate, setCustomDate] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [projectItems, setProjectItems] = useState([]);
  const [loadingModal, setLoadingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCard, setSelectedCard] = useState("");
  const [projectKey, setProjectKey] = useState("");
  const [teamItem, setTeamItem] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const signup_new = localStorage.getItem('signup_new');
  const [overviewLoading, setOverviewLoading] = useState({
    project_overview: false,
    project_health: false,
  });
  const [overviewData, setOverviewData] = useState("");
  const [healthData, setHealthData] = useState("");
  const [healthLoading, setHealthLoading] = useState(false);
  const [unassignedData, setUnassignedData] = useState("");
  const [unassignedLoading, setUnassignedLoading] = useState(false);
  const [revenueLoading, setRevenueLoading] = useState({
    revenue_overview: false,
    revenue_new_lost: false,
  });
  const [revenueData, setRevenueData] = useState("");
  const [userModalShow, setUserModalShow] = useState(false);
  const [servicesData, setServicesData] = useState([]);
  const [agencyData, setAgencyData] = useState([]);
  const [servicesLoading, setServicesLoading] = useState({
    revenue_services: false,
    project_services: false,
  });

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name', 'budget_list', 'users_list', 'checkList_list']?.forEach(key => localStorage.removeItem(key));
  };

  const handleCloseAdd = () => {
    setShowAdd(false);
    localStorage.removeItem('project_modal');
  }

  useEffect(() => {
    if (dateList && userPermissions?.includes('agency_dashboard') && userInfo?.is_active == 1 && role !== 'manager') {
      RevenueServicesApi();
      AgProjectOverview();
      AgProjectRevenue();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1' && userPermissions?.includes('agency_dashboard')) {
      setTimeout(() => {
        RevenueServicesApi();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1' && userPermissions?.includes('agency_dashboard')) {
      setTimeout(() => {
        AgProjectOverview();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1' && userPermissions?.includes('agency_dashboard')) {
      setTimeout(() => {
        AgProjectRevenue();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1' && userPermissions?.includes('agency_dashboard')) {
      setTimeout(() => {
        AgUnassignedRevenue();
        AgProjectHealth();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const RevenueServicesApi = (date, key) => handleApiCall({
    apiFn: GetRevenueServices,
    date,
    dateList,
    key,
    loadingSetter: setServicesLoading,
    dataSetter: setServicesData,
    mapKeys: {
      revenue_services: "revenueServices",
      project_services: "projectServices",
    },
  });

  const AgProjectOverview = (date, key) => handleApiCall({
    apiFn: GetAgProjectOverview,
    date,
    dateList,
    key,
    loadingSetter: setOverviewLoading,
    dataSetter: setOverviewData,
    mapKeys: {
      project_overview: "projectOverview",
      project_health: "projectHealth",
    },
  });

  const AgProjectRevenue = (date, key) => handleApiCall({
    apiFn: GetAgRevenue,
    date,
    dateList,
    key,
    loadingSetter: setRevenueLoading,
    dataSetter: setRevenueData,
    mapKeys: {
      revenue_overview: "overview",
      revenue_new_lost: "revenue",
    },
  });

  useEffect(() => {
    if (userPermissions?.includes('agency_dashboard') && userInfo?.is_active == 1 && role !== 'manager') {
      GetAgencyDetails();
      AgUnassignedRevenue();
      AgProjectHealth();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPermissions]);

  const AgProjectHealth = async () => {
    setHealthData(null);
    try {
      setHealthLoading(true);
      const { data, status } = await GetAgProjectHealth();
      if (status === 200) {
        setHealthData(data?.data);
      }
      setHealthLoading(false);
    } catch (error) {
      setHealthLoading(false);
      errorToast(error);
    }
  };

  const AgUnassignedRevenue = async () => {
    setUnassignedData([]);
    try {
      setUnassignedLoading(true);
      const { data, status } = await GetAgUnassignedRevenue();
      if (status === 200) {
        setUnassignedData(data?.data || []);
      }
      setUnassignedLoading(false);
    } catch (error) {
      setUnassignedLoading(false);
      errorToast(error);
    }
  };

  const GetAgencyDetails = async () => {
    try {
      const { data, status } = await AgencyDetails();
      if (status === 200) {
        setAgencyData(data?.data || []);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleModalClose = () => {
    setSelectedCard("");
    setProjectKey("");
    setTeamItem("");
    setModalOpen(false);
  }

  useEffect(() => {
    if (search.get('checkcardApi') === '1') {
      setTimeout(() => {
        handleModalShow(selectedCard, teamItem ? teamItem : projectKey);
        setModalOpen(false);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleModalShow = (selectcard, key) => {
    setSelectedCard(selectcard);
    if (["team_project_insight"].includes(selectcard)) {
      setTeamItem(key);
      setProjectKey(key?.id);
    } else {
      setProjectKey(key);
    }
    setProjectItems([]);

    const dateRange = selectedDate?.[selectcard];
    if (key) {
      if (["revenue_services", "project_services"].includes(selectcard)) {
        fetchModalApiList(GetProjectsRevenueServices, key, dateRange);
      } else if (["project_health"].includes(selectcard)) {
        fetchModalApiList(GetHealthProjects, key, 'project_health');
      } else if (["team_project_insight"].includes(selectcard)) {
        fetchModalApiList(GetTeamProject, key?.id, dateRange);
      } else {
        fetchModalApiList(GetRecProjects, key, dateRange);
      }
    }
    setModalOpen(true);
  };

  const fetchModalApiList = async (apiFn, key, dateRange) => {
    try {
      setLoadingModal(true);
      const startDate = moment(dateRange?.start || dateList?.start).format("YYYY-MM-DD");
      const endDate = moment(dateRange?.end || dateList?.end).format("YYYY-MM-DD");
      let response;
      if (dateRange === 'project_health') {
        response = await apiFn(key);
      } else {
        response = await apiFn(startDate, endDate, key);
      }
      const { data, status } = response;
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map((item, index) => ({
          index: index + 1,
          totalRevenue: calculateSum(item?.project_budgets?.map(el => el?.revenue ?? 0)),
          ...item,
        }));
        setProjectItems(arrList);
      }
    } catch (error) {
      errorToast(error);
    } finally {
      setLoadingModal(false);
    }
  };

  const handleNavigation = (obj) => {
    const projectId = obj?.id || obj?.project_id
    localStorage.setItem('toggle_menu', true);
    localStorage.setItem("table_name", btoa(projectId));
    localStorage.setItem("project_title", safeBtoa(obj?.title));
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false }, });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null }, });
      menuLocalStorageset();
      localStorage.setItem("project_name", btoa(obj?.url));
      localStorage.setItem("chart_active", "average");
      clearProjectStorage();
      navigate(`/project/${btoa(projectId)}/client-dashboard`);
    } else {
      navigate(`/project/${btoa(projectId)}/connections`);
    }
  };

  const cardProps = { dateList, dateRange, customDate, setSelectedDate, handleModalShow, handleNavigation }
  const cardModalProps = { handleClose: handleModalClose, data: projectItems, loading: loadingModal, projectKey, selectedCard, teamItem, handleModalShow, handleNavigation, };


  const [showPlanModal, setShowPlanModal] = useState(false);
  const signup_email = atob(localStorage.getItem('signup_email'));
  const isNewUser = localStorage.getItem('isNewUser');
  const payment_info = localStorage.getItem('payment_info');

  useEffect(() => {
    if (payment_info) {
      setShowPlanModal(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payment_info]);

  useEffect(() => {
    if (userInfo?.user_sub_details?.length === 0) {
      if (isNewUser === true || signup_email === userInfo?.email || userInfo?.is_active === 3 || userInfo?.parent_user?.is_active === 3) {
        setShowPlanModal(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  // useEffect(() => {
  //   initGoogleApi();
  // }, []);

  // const handleExport = async () => {
  //   const data = [
  //     ["Name", "Email", "Age"],
  //     ["Akash", "akash@gmail.com", 25],
  //     ["Jay", "jay@gmail.com", 30],
  //   ];

  //   const ok = await exportToGoogleSheet(data);

  //   if (ok) alert("Data Exported Successfully!");
  //   else alert("Failed to export!");
  // };

  return (
    <>
      {/* <button onClick={handleExport}>
        Export to Google Sheet
      </button> */}
      {showPlanModal ? <QuestionsPage setShowPlanModal={setShowPlanModal} /> : !signup_new ?
        <div className='account-manager-wrapper agency-dashboard-overview'>
          {role === 'admin' && <SubscriptionsBannerPage />}
          <div className='overview-title-block'>
            <p>Welcome back, <span>{userPermissions?.includes('agency_dashboard') ? agencyData?.agencyName : <>{userInfo?.first_name ?? ''} {userInfo?.last_name ?? ''}</>}</span></p>
          </div>
          <div className='title-list-block mb-4'>
            <div className='overview-title-block'>
              <div className='main-title'>
                <img src={agencyData?.agencyImage ? agencyData?.agencyImage : AvatarImg} alt="" />
                <h5>{role === 'manager' && !userPermissions?.includes('manager_dashboard') ? 'Manager' : userPermissions?.includes('agency_dashboard') ? 'Agency' : 'Projects'} Dashboard</h5>
              </div>
            </div>

            {(role === 'manager' && !userPermissions?.includes('manager_dashboard')) || userPermissions?.includes('agency_dashboard') &&
              <AgencyNewDateRangePicker
                allPicker={true}
                value={dateList}
                dateRange={dateRange}
                customSelectDate={customDate}
                callback={(start, end, _, periodValue, isCustom) => {
                  setDateList({ start, end });
                  setCustomDate(isCustom);
                  if (!isCustom) {
                    setDateRange(periodValue);
                  } else {
                    setDateRange(null);
                  }
                }}
              />}
            <AddProjectBtn onClick={handleShowAdd} className="btn-primary rounded-2" />
          </div>
          {/* <DndProvider backend={HTML5Backend}>
            <MainCardList />
          </DndProvider> */}
          <div className='row g-4'>
            {(role === 'manager' && !userPermissions?.includes('manager_dashboard')) || userPermissions?.includes('agency_dashboard') && <>
              <div className='col-xl-5'>
                <AgencyProjectOverview data={overviewData?.projectOverview ?? []} handleOnClick={AgProjectOverview} loading={overviewLoading?.project_overview} {...cardProps} />
              </div>
              <div className='col-xl-7'>
                <div className='row g-4 revenue-health-block'>
                  <div className='col-md-6'>
                    <RevenueOverview data={revenueData?.overview ?? []} handleOnClick={AgProjectRevenue} loading={revenueLoading?.revenue_overview} {...cardProps} />
                  </div>
                  <div className='col-md-6'>
                    <ProjectHealth data={healthData} handleOnClick={AgProjectHealth} loading={healthLoading} {...cardProps} />
                  </div>
                </div>
              </div>
              <div className='col-lg-12'>
                <UpcomingRevenue {...cardProps} />
              </div>
              <div className='col-lg-4'>
                <NewVsLostRevenueProgress data={revenueData?.revenue ?? []} handleOnClick={AgProjectRevenue} loading={revenueLoading?.revenue_new_lost} {...cardProps} />
              </div>
              <div className='col-lg-4'>
                <RevenueServices
                  data={servicesData?.revenueServices ?? []}
                  handleOnClick={RevenueServicesApi}
                  loading={servicesLoading?.revenue_services}
                  {...cardProps}
                />
              </div>
              {/* <div className='col-lg-6'>
                <ProjectServices
                  data={servicesData?.projectServices ?? []}
                  handleOnClick={RevenueServicesApi}
                  loading={servicesLoading?.project_services}
                  {...cardProps}
                />
              </div> */}
              <div className='col-lg-4'>
                <UnassignedRevenue
                  data={unassignedData}
                  loading={unassignedLoading}
                  {...cardProps}
                />
              </div>
              <div className='col-12'>
                <TeamProjectInsight {...cardProps} />
              </div>
              <div className='col-12'>
                <ProjectAnalytics {...cardProps} />
              </div>
            </>}
            <div className='col-12 agency-dashboard-wrapper'>
              <ProjectChartPage />
              <MainTable handleShowAdd={handleShowAdd} agencyNew={true} />
            </div>
            {/* <div className='col-12'>
            <div className='card card-body'>
              <div className='text-center'>
                <button type="button" className='btn btn-purple-gradient'>
                  <i className="ri-add-line align-middle font-size-18"></i> Add Widget
                </button>
              </div>
            </div>
          </div> */}
          </div>
        </div> : ''}
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject setShowAdd={setShowAdd} setUserModalShow={setUserModalShow} all_project={true} />
          </div>
        </>
      </Modal>
      {showAdd && <UserDashboardAssignProject
        setUserModalShow={setUserModalShow}
        userModalShow={userModalShow}
        all_project_user={true}
        setShowAdd={setShowAdd}
      />}
      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={modalOpen} onHide={handleModalClose} centered>
        <>
          {['unassigned_overview', 'project_overview', 'revenue_services', 'project_services', 'project_health', 'team_project_insight']?.includes(selectedCard) &&
            <RecurringProjectsModal {...cardModalProps} />
          }
          {['revenue_overview', 'revenue_new_lost']?.includes(selectedCard) &&
            <RevenueModal {...cardModalProps} />
          }
        </>
      </Modal>
    </>
  )
}

export default AgencyDashboardPageSection