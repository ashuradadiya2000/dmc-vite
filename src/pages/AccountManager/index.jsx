import { useEffect, useState } from 'react'
import moment from 'moment';
import { AddProjectBtn, calculateSum, clearProjectStorage, errorToast, formatMoney, getFaviconUrl, isArrayValid, LoadingMessage, menuLocalStorageset, safeBtoa } from '../../helper';
import DashboardAddProject from '../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import { Modal } from 'react-bootstrap';
import AuditCard from './components/audit-card';
import RankingCard from './components/ranking-card';
import BacklinkCard from './components/backlink-card';
import SearchConsoleCard from './components/gsc-card';
import AnalyticsCard from './components/ga4-card';
import { ActiveProjectIcon, LostRevenueIcon, NewRevenueIcon, RecurringRevenueIcon, ServiceIcon, TeamsGroupIcon, TeamsIcon } from '../../components/icons/icons';
import ProjectOverviewCard from './components/project-overview';
import TeamModals from './team-modal';
import AgencyNewDateRangePicker from '../AgencyDashboard/datepicker/agency-datepicker';
import { AgTeamList, GetProjectOverview, GetTeamDash } from '../../services/manager-dashboard';
import { handleApiCall } from '../AgencyDashboard/defultdata';
import SearchSelect from '../../components/select';
import { useDispatch, useSelector } from 'react-redux';
import ProjectChartPage from '../AgencyDashboard/components/project-chart-page';
import MainTable from '../AgencyDashboard/components/main-table';
import { GetAgTeamMember, GetRecProjects } from '../../services/agency-dashboard';
import RecurringProjectsModal from '../AgencyDashboard/components/recurring-projects-modal';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../redux/constants/actionTypes';
import { useNavigate } from 'react-router-dom';
import GoogleAdsCard from './components/gAds-card';
import SearchableModal from '../Teams/components/project-user-modal';
import MetaAdsCard from './components/metaAds-card';
import FacebookCard from './components/facebook-card';
import InstagramCard from './components/instagram-card';
import LinkedinCard from './components/linkedin-card';
import YoutubeCard from './components/youtube-card';
import usePermission from '../../helper/usePermission';

const AccountManagerSection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const defultDate = moment().startOf("month").toDate();
  const end = moment().subtract(0, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [dateRange, setDateRange] = useState({ value: "THIS_MONTH", label: "This month" });
  const [customDate, setCustomDate] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [teamUserData, setTeamUserData] = useState("");
  const [teamUserLoading, setTeamUserLoading] = useState(false);
  const [overviewData, setOverviewData] = useState("");
  const [projectItems, setProjectItems] = useState([]);
  const [loadingModal, setLoadingModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState("");
  const [projectKey, setProjectKey] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [teamItem, setTeamItem] = useState("");
  const [overviewLoading, setOverviewLoading] = useState({
    project_overview: false,
    project_health: false,
  });
  const [teamData, setTeamData] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState("");
  const [userModalShow, setUserModalShow] = useState(false);
  const [teamsModal, setTeamsModal] = useState(false);
  const [teamsModalData, setTeamsModalData] = useState([]);
  const [teamModalLoading, setTeamModalLoading] = useState(false);

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name', 'budget_list', 'users_list', 'checkList_list']?.forEach(key => localStorage.removeItem(key));
  };

  const handleCloseAdd = () => {
    setShowAdd(false);
    localStorage.removeItem('project_modal');
  }

  const handleTeamsModalClose = () => {
    setTeamsModal(false);
    setTeamsModalData([]);
  }

  const handleTeamsModalShow = async () => {
    setTeamsModal(true);
    setTeamsModalData([]);
    try {
      if (selectedTeam?.id) {
        setTeamModalLoading(true);
        const { data, status } = await GetAgTeamMember(selectedTeam?.id);
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map((item, index) => {
            const user = item?.user ?? {};
            return {
              index: index + 1,
              fullName: `${user?.first_name ?? ''} ${user?.last_name ?? ''}`.trim(),
              email: user?.email ?? '',
              profile_url: user?.profile_url ?? '',
              ...item,
            };
          });

          setTeamsModalData(arrList);
        }
      }
      setTeamModalLoading(false);
    } catch (error) {
      setTeamModalLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    GetAgTeamList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const GetAgTeamList = async () => {
    setTeamData([])
    try {
      setTeamLoading(true);
      const { data, status } = await AgTeamList();
      if (status === 200) {
        setTeamData(data?.data || []);
        if (data?.data?.length > 0) {
          setSelectedTeam(data?.data[0])
        }
      }
      setTeamLoading(false);
    } catch (error) {
      setTeamLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetProjectOverviewData();
      GetTeamDashList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetProjectOverviewData = (date, key) => handleApiCall({
    apiFn: GetProjectOverview,
    date,
    dateList,
    key,
    teamId: selectedTeam?.id,
    loadingSetter: setOverviewLoading,
    dataSetter: setOverviewData,
    mapKeys: {
      project_overview: "projectOverview",
    },
  });

  const GetTeamDashList = async (date) => {
    setTeamUserData([])
    try {
      const startDate = moment(date?.start || dateList?.start).format("YYYY-MM-DD");
      const endDate = moment(date?.end || dateList?.end).format("YYYY-MM-DD");
      const payload = {
        startDate: startDate,
        endDate: endDate,
        teamId: selectedTeam?.id,
      };
      setTeamUserLoading(true);
      const { data, status } = await GetTeamDash(payload);
      if (status === 200) {
        setTeamUserData(data?.data);
      }
      setTeamUserLoading(false);
    } catch (error) {
      setTeamUserLoading(false);
      errorToast(error);
    }
  };

  const handleModalClose = () => {
    setSelectedCard("");
    setProjectKey("");
    setModalOpen(false);
  }

  const handleModalShow = (selectcard, key) => {
    setSelectedCard(selectcard);
    setProjectKey(key);
    setProjectItems([]);

    const dateRange = selectedDate?.[selectcard];
    if (key) {
      fetchModalApiList(GetRecProjects, key, dateRange);
    }
    setModalOpen(true);
  };

  const fetchModalApiList = async (apiFn, key, dateRange) => {
    try {
      if (selectedTeam?.id) {
        setLoadingModal(true);
        const startDate = moment(dateRange?.start || dateList?.start).format("YYYY-MM-DD");
        const endDate = moment(dateRange?.end || dateList?.end).format("YYYY-MM-DD");
        const { data, status } = await apiFn(startDate, endDate, key, selectedTeam?.id);
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map((item, index) => ({
            index: index + 1,
            totalRevenue: calculateSum(item?.project_budgets?.map(el => el?.revenue ?? 0)),
            ...item,
          }));
          setProjectItems(arrList);
        }
      }
      setLoadingModal(false);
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
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchProjectValue, setSearchProjectValue] = useState("");
  const [showProjectModal, setShowProjectModal] = useState(false);
  const handleCloseProject = () => {
    setSelectedItem([]);
    setShowProjectModal(false);
  }

  const handleShowProject = (item) => {
    if (item?.data?.length > 0) {
      const filtered = item?.data?.filter(el =>
        item?.label === 'Connected' ? el?.project_con_token : !el?.project_con_token
      );
      setSelectedItem({ label: item?.label, data: filtered });
      setShowProjectModal(true);
    }
  }

  const cardProps = { dateList, dateRange, customDate, setSelectedDate, selectedTeam, handleModalShow, handleNavigation, handleShowProject }
  const cardModalProps = { handleClose: handleModalClose, data: projectItems, loading: loadingModal, projectKey, selectedCard, teamItem, handleModalShow, handleNavigation };
  return (
    <>
      <div className='account-manager-wrapper agency-dashboard-overview'>
        <div className='title-list-block'>
          <div className='overview-title-block'>
            <p>Welcome back, <span>{userInfo?.first_name ?? ''} {userInfo?.last_name ?? ''}</span></p>
            <div className='main-title manager-main-title'>
              <img src={getFaviconUrl("https://www.gbim.com")} alt="" />
              {teamData?.length > 1 ? <SearchSelect
                options={teamData}
                isLoading={teamLoading}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.id}
                value={selectedTeam ?? ''}
                onChange={(el) => setSelectedTeam(el)}
                placeholder="Select team"
                maxMenuHeight={150}
                className='manager-team-dropdown'
              /> :
                <h5>{selectedTeam?.name ?? ''}</h5>}
            </div>
          </div>
          <div className='ms-auto'>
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
            />
          </div>
          <AddProjectBtn onClick={handleShowAdd} className="btn-primary" />
        </div>
        <div className='project-overview-block'>
          <div className='row g-3'>
            <div className='col-xxl-5'>
              <ProjectOverviewCard {...cardProps} data={overviewData?.projectOverview ?? []} handleOnClick={GetProjectOverviewData} loading={overviewLoading?.project_overview} />
            </div>
            <div className='col-xxl-7'>
              <div className='row g-3'>
                <div className='col-md-6'>
                  <div className='card card-body project-card'>
                    {teamUserLoading ? <LoadingMessage /> : <>
                      <div className='card-title-block mb-4 title-block'>
                        <h6><TeamsIcon />Team: <text style={{ color: "#45025e" }}>{teamUserData?.name ?? ''}</text></h6>
                        <AgencyNewDateRangePicker
                          className="ms-auto"
                          value={dateList}
                          dateRange={dateRange}
                          customSelectDate={customDate}
                          callback={(start, end) => {
                            setSelectedDate(prev => ({
                              ...prev,
                              team_overview: { start, end }
                            }));
                            GetTeamDashList({ start, end })
                          }}
                        />
                      </div>
                      <div className='team-services-block'>
                        <div className='team-item' style={{ "--color": '158, 114, 233' }}>
                          <div className='team-content'>
                            <div className='card-name'><ServiceIcon /> Service</div>
                            <h6 className='text-uppercase'>{teamUserData?.service?.replaceAll('_', ' ')}</h6>
                          </div>
                        </div>
                        <div className='team-item' style={{ "--color": '114, 158, 233' }}>
                          <div className='team-content'>
                            <div className='card-name'><ActiveProjectIcon fill="#729EE9" /> Active Project</div>
                            <h6>{teamUserData?.totalProjects ?? 0}</h6>
                          </div>
                        </div>
                        <div className='team-item' style={{ "--color": '0, 153, 80' }}>
                          <div className='team-content'>
                            <div className='card-name'><RecurringRevenueIcon /> Monthly Recurring Revenue</div>
                            <h6>₹ {formatMoney(teamUserData?.monthlyRecRevenue) ?? 0}</h6>
                          </div>
                        </div>
                        <div className='team-item' style={{ "--color": '143, 41, 231' }}>
                          <div className='team-content'>
                            <div className='card-name'><NewRevenueIcon /> New Revenue</div>
                            <h6>₹ {formatMoney(teamUserData?.newRevenue) ?? 0}</h6>
                          </div>
                        </div>
                        <div className='team-item' style={{ "--color": '255, 4, 4' }}>
                          <div className='team-content'>
                            <div className='card-name'><LostRevenueIcon /> Lost Revenue</div>
                            <h6>₹ {formatMoney(teamUserData?.lostRevenue) ?? 0}</h6>
                          </div>
                        </div>
                        <div className='team-item' style={{ "--color": '255, 149, 34' }}>
                          <div className='team-content'>
                            <div className='card-name'><TeamsGroupIcon /> Total Members</div>
                            <h6>{teamUserData?.totalMembers ?? 0}</h6>
                          </div>
                          <div className='card-link'><span onClick={handleTeamsModalShow}>Member insight</span></div>
                        </div>
                      </div>
                    </>}
                  </div>
                </div>
                {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) && <div className='col-md-6'>
                  <RankingCard />
                </div>
                }
              </div>
            </div>
            {/* <div className='col-xxl-5'>
              <CrmCard />
            </div> */}
            {hasPermissions(['website_audit', 'view_website_audit']) && <div className='col-12'>
              <AuditCard {...cardProps} />
            </div>
            }
            {hasPermissions(['backlinks', 'view_backlinks']) && <div className='col-12'>
              <BacklinkCard {...cardProps} />
            </div>
            }
            {userPermissions?.includes('google_analytics') && <div className='col-xxl-6'>
              <AnalyticsCard {...cardProps} />
            </div>}
            {userPermissions?.includes('gsc') && <div className='col-xxl-6'>
              <SearchConsoleCard {...cardProps} />
            </div>}
            {userPermissions?.includes('google_ads') && <div className='col-xxl-6'>
              <GoogleAdsCard {...cardProps} />
            </div>}
            {userPermissions?.includes('facebook_ads') && <div className='col-xxl-6'>
              <MetaAdsCard {...cardProps} />
            </div>}
            {userPermissions?.includes('facebook') && <div className='col-xxl-6'>
              <FacebookCard {...cardProps} />
            </div>}
            {userPermissions?.includes('instagram') && <div className='col-xxl-6'>
              <InstagramCard {...cardProps} />
            </div>}
            {userPermissions?.includes('linkedin') && <div className='col-xxl-6'>
              <LinkedinCard {...cardProps} />
            </div>}
            {userPermissions?.includes('youtube') && <div className='col-xxl-6'>
              <YoutubeCard {...cardProps} />
            </div>}
            <div className='col-12 agency-dashboard-wrapper'>
              <ProjectChartPage />
              <MainTable handleShowAdd={handleShowAdd} agencyNew={true} />
            </div>
          </div>
        </div>
      </div>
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

      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={teamsModal} onHide={handleTeamsModalClose} centered>
        <>
          <TeamModals data={teamsModalData} loading={teamModalLoading} handleClose={handleTeamsModalClose} />
        </>
      </Modal>

      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={modalOpen} onHide={handleModalClose} centered>
        <>
          {['project_overview']?.includes(selectedCard) &&
            <RecurringProjectsModal {...cardModalProps} />
          }
        </>
      </Modal>
      <SearchableModal
        managerDashboard={true}
        nodataMessage="No projects found here yet"
        className="total-project-modal"
        show={showProjectModal}
        onHide={handleCloseProject}
        title={`${selectedItem?.label} Project`}
        searchValue={searchProjectValue}
        setSearchValue={setSearchProjectValue}
        selectedItem={selectedItem?.data}
        allLabel="All Project"
        searchKeys={["title", "url"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
            <p>
              {item?.title}
              <span className="project-subtext">{item?.url ? `(${item?.url})` : ''}</span>
            </p>
          </div>
        )}
      />
    </>
  )
}

export default AccountManagerSection
