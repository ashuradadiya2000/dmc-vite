import TablePagination from '../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../components/table';
import { calculateSum, CommonSearchBar, errorToast, formatMoney, getPagination, isArrayValid, UrlTooltip } from '../../../helper';
import { AgDashboardToggleList, analyticsColumn, healthColumn, RecurringColumn, revenueColumn, revenueDeactiveColumn, servicesColor, servicesColumn, teamActiveColumn, teamDeactiveColumn, unassignedColumn } from '../defultdata';
import moment from 'moment';
import HealthRow from './health-row';
import ToolTipCustom from '../../../components/tooltip';
import AvatarImg from "../../../assets/images/default-avatar.png";
import { useEffect, useState } from 'react';
import SearchableModal from '../../Teams/components/project-user-modal';
import ProjectSettingModal from './project-setting';
import { useSelector } from 'react-redux';
import { GetAgTeamMemberList } from '../../../services/agency-dashboard';
import { Dropdown } from 'react-bootstrap';
import { ColoumnsIcon } from '../../../components/icons/icons';
import SearchSelect from '../../../components/select';

const RecurringProjectsModal = ({ data, handleClose, loading, projectKey, selectedCard, teamItem, handleModalShow, handleNavigation }) => {
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState([]);
  const [searchUserValue, setSearchUserValue] = useState("");
  const { userPermissions, role } = useSelector((state) => state?.user);
  const [projectRow, setProjectRow] = useState("");
  const [show, setShow] = useState(false);
  const [activeTab, setActiveTab] = useState('team_project');
  const [activeProjectTab, setActiveProjectTab] = useState({ key: 1, label: "Active" });
  const [teamList, setTeamList] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);

  const titleData = {
    recurring: { title: "Recurring", bgColor: "#E8FFF2", color: "#009950", },
    onboard: { title: "Onboard", bgColor: "#F4E8FF", color: "#8F29E7", },
    paused: { title: "Pause", bgColor: "#FFEEEE", color: "#E10404", },
    unassigned: { title: "Unassigned", bgColor: "#ededed", color: "#9C9C9C", },
    on_track: { title: "On Track", bgColor: "#3E71D71a", color: "#3E71D7", },
    at_risk: { title: "At Risk", bgColor: "#E6892D1a", color: "#E6892D", },
    none: { title: "None", bgColor: "#9C9C9C1a", color: "#9C9C9C", },
  }

  const localStorageKey = teamItem?.service || (["revenue_services", "project_services", "team_project_insight"].includes(selectedCard) ? selectedCard : titleData?.[projectKey]?.title?.toLowerCase() || "");

  const storedArrayList = localStorage.getItem(`card_${localStorageKey}`);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleProjectShow = (item) => {
    const selectItem = {
      ...item,
      id: item?.id ?? item?.project_id
    }
    setShow(true);
    setProjectRow(selectItem);
  };

  const handleProjectClose = () => {
    setShow(false);
  };

  const handleShowUser = (item) => {
    setSelectedItem(item?.project_teams);
    setShowUserModal(true);
  };

  const handleCloseUser = () => {
    setSelectedItem([]);
    setShowUserModal(false);
  }

  const columns = [
    {
      dataField: "index",
      text: "Sr. No.",
      headerStyle: { width: 30, minWidth: 30 },
      hidden: parsedArrayList?.index === true ? true : false,
      formatter: (_, item) => (
        <span>{item?.index}.</span>
      ),
    },
    {
      dataField: "title",
      text: "Company Name",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => (
        <><UrlTooltip value={item?.url} title={item?.title} onClick={() => handleNavigation(item)} /></>
      ),
    },
    {
      dataField: "service",
      text: "Service",
      hidden: parsedArrayList?.service === true ? true : false || ["unassigned", "at_risk", "on_track", "none"].includes(projectKey) ? true : false,
      headerStyle: { width: 280, minWidth: 280 },
      formatter: (_, item) => {
        return (
          <span className='gap-1 flex-wrap'>
            {item?.project_budgets?.length > 0 ? isArrayValid(item?.project_budgets)?.map((el, i) => {
              let colors = servicesColor?.find(ele => ele?.value === el?.service);
              if (!colors) {
                if (!data[el?.service]) {
                  const nextColor = servicesColor[Object.keys(data).length % servicesColor.length];
                  data[el?.service] = nextColor;
                }
                colors = data[el?.service];
              }
              return (
                <span className="service-badge text-uppercase" key={i} style={{ "--color": colors?.color, "--bg-color": colors?.bgColor }}>{el?.service?.replaceAll('_', ' ')}</span>
              );
            }) : '-'}
          </span>
        );
      },
    },
    {
      dataField: "project_teams",
      text: "Team",
      headerStyle: { width: 130, minWidth: 130 },
      hidden: parsedArrayList?.project_teams === true ? true : false || ["unassigned", "at_risk", "on_track", "none"].includes(projectKey) ? true : false,
      formatter: (_, item) => {
        return <div className="assign-member-list">
          {item?.project_teams?.length > 0 ? <>
            {isArrayValid(item?.project_teams)?.slice(0, 5)?.map((el, i) => {
              return (
                <ToolTipCustom values={<div className="text-capitalize">{el?.name ?? ''}</div>} icons={<img key={i} src={el?.team_profile_url ?? AvatarImg} alt="" />} />
              );
            })}
            <span className="text-primary read-more-list custom-tooltip" onClick={() => handleShowUser(item)}>
              <i className="ri-information-line font-size-16"></i>
              <span className="hover-tooltip">Team List</span>
            </span>
          </> : '-'}
        </div>
      },
    },
    {
      dataField: "sales_person",
      text: "Sales Person",
      hidden: parsedArrayList?.sales_person === true ? true : false,
      formatter: (_, item) => item?.sales_person ? <span>{item?.sales_person}</span> : 'N/A',
    },
    {
      dataField: "start_date",
      text: "Start Date",
      sort: true,
      hidden: parsedArrayList?.start_date === true ? true : false,
      formatter: (_, item) => item?.start_date ? moment(item?.start_date)?.format("DD MMM YY") : 'N/A',
    },
    {
      dataField: "totalRevenue",
      text: "Revenue",
      sort: true,
      hidden: parsedArrayList?.totalRevenue === true ? true : false || ["unassigned", "at_risk", "on_track", "none", 'projects'].includes(projectKey) ? true : false,
      formatter: (_, item) => {
        const totalRevenue = calculateSum(item?.project_budgets?.map(el => el?.revenue ?? 0));
        return totalRevenue ? <>₹{formatMoney(totalRevenue)}</> : 'N/A'
      },
    },
    {
      dataField: "health",
      text: "Status",
      hidden: parsedArrayList?.health === true ? true : false,
      formatter: (_, item) => ["at_risk", "on_track", "none"].includes(projectKey) ? <span className='service-badge text-capitalize' style={{ "--color": titleData[projectKey]?.color, "--bg-color": titleData[projectKey]?.bgColor }}>{item?.health?.replace("_", " ")}</span> : <HealthRow item={item} />,
    },
    {
      dataField: "id",
      text: "Action",
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} disabled={!userPermissions?.includes("add_project")} onClick={() => handleProjectShow(item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const servicesColumns = [
    {
      dataField: "index",
      text: "Sr. No.",
      headerStyle: { width: 30, minWidth: 30 },
      hidden: parsedArrayList?.index === true ? true : false,
      formatter: (_, item, index) => (
        <span>{activeTab === 'team_project' ? index + 1 : item?.index}.</span>
      ),
    },
    {
      dataField: "title",
      text: "Company Name",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => (
        <><UrlTooltip value={item?.url} title={item?.title} onClick={() => handleNavigation(item)} /></>
      ),
    },
    {
      dataField: "service",
      text: "Service",
      hidden: parsedArrayList?.service === true ? true : false,
      formatter: (_, item) => {
        let colors = servicesColor?.find(ele => ele?.value === item?.service);
        // if not found in predefined list
        if (!colors) {
          if (!data[item?.service]) {
            // assign a color deterministically (based on hash or round-robin)
            const assignedColor = servicesColor[Object.keys(data).length % servicesColor?.length + 4];
            data[item?.service] = assignedColor;
          }
          colors = data[item?.service];
        }
        return (
          <span className="service-badge text-uppercase" style={{ "--color": teamItem?.color ?? colors?.color, "--bg-color": teamItem?.bgColor ?? colors?.bgColor }}>{item?.service?.replaceAll('_', ' ')}</span>
        );
      },
    },
    {
      dataField: "sales_person",
      text: "Sales Person",
      hidden: parsedArrayList?.sales_person === true ? true : false,
      formatter: (_, item) => item?.sales_person ? <span>{item?.sales_person}</span> : 'N/A',
    },
    // {
    //   dataField: 'totalrevenue',
    //   text: 'Total Revenue',
    //   hidden: parsedArrayList?.totalrevenue === true ? true : false || ["project_services"].includes(selectedCard) ? true : false,
    //   formatter: (_, item) => {
    //     const totalrevenue = (parseInt(item?.monthlyRecRevenue) + parseInt(item?.newRevenue))
    //     return (
    //       <span className='label-block'>₹{totalrevenue ? formatMoney(totalrevenue) : '0'}</span>
    //     )
    //   },
    // },
    {
      dataField: 'latest_budget',
      text: 'Services Amount',
      hidden: parsedArrayList?.latest_budget === true ? true : false || ["project_services"].includes(selectedCard) ? true : false,
      formatter: (_, item) => {
        return (
          <span className='label-block'>₹{item?.latest_budget ? formatMoney(item?.latest_budget) : '0'}</span>
        )
      },
    },
    // {
    //   dataField: 'monthlyRecRevenue',
    //   text: <>MRR <ToolTipCustom values="Monthly Recurring Revenue" icons={<i className="ri-information-line"></i>} /></>,
    //   hidden: parsedArrayList?.monthlyRecRevenue === true ? true : false || ["project_services"].includes(selectedCard) ? true : false || activeProjectTab?.key === 0,
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#00A355" }}>₹{item?.monthlyRecRevenue ? formatMoney(item?.monthlyRecRevenue) : '0'}</span>
    //     )
    //   },
    // },
    // {
    //   dataField: 'newRevenue',
    //   text: <>NR <ToolTipCustom values="New Revenue" icons={<i className="ri-information-line"></i>} /></>,
    //   hidden: parsedArrayList?.newRevenue === true ? true : false || ["project_services"].includes(selectedCard) ? true : false || activeProjectTab?.key === 0,
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#8F29E7" }}>₹{item?.newRevenue ? formatMoney(item?.newRevenue) : '0'}</span>
    //     )
    //   },
    // },
    {
      dataField: 'lostRevenue',
      text: <>LR <ToolTipCustom values="Lost Revenue" icons={<i className="ri-information-line"></i>} /></>,
      hidden: parsedArrayList?.lostRevenue === true ? true : false || ["project_services"].includes(selectedCard) ? true : false || activeProjectTab?.key === 1,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#EF2222" }}>₹{item?.lostRevenue ? formatMoney(item?.lostRevenue) : '0'}</span>
        )
      },
    },
    {
      dataField: "id",
      text: "Action",
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} disabled={!userPermissions?.includes("add_project")} onClick={() => handleProjectShow(item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const teamInsightColumns = [
    {
      dataField: "index",
      text: "Sr. No.",
      headerStyle: { width: 30, minWidth: 30 },
      hidden: parsedArrayList?.index === true ? true : false,
      formatter: (_, item, index) => (
        <span>{activeTab === 'team_project' ? index + 1 : item?.index}.</span>
      ),
    },
    {
      dataField: "title",
      text: "Company Name",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => (
        <><UrlTooltip value={item?.url} title={item?.title} onClick={() => handleNavigation(item)} /></>
      ),
    },
    {
      dataField: "service",
      text: "Service",
      hidden: parsedArrayList?.service === true ? true : false,
      formatter: (_, item) => {
        let colors = servicesColor?.find(ele => ele?.value === item?.service);
        // if not found in predefined list
        if (!colors) {
          if (!data[item?.service]) {
            // assign a color deterministically (based on hash or round-robin)
            const assignedColor = servicesColor[Object.keys(data).length % servicesColor?.length + 4];
            data[item?.service] = assignedColor;
          }
          colors = data[item?.service];
        }
        return (
          <span className="service-badge text-uppercase" style={{ "--color": teamItem?.color ?? colors?.color, "--bg-color": teamItem?.bgColor ?? colors?.bgColor }}>{item?.service?.replaceAll('_', ' ')}</span>
        );
      },
    },
    {
      dataField: "sales_person",
      text: "Sales Person",
      hidden: parsedArrayList?.sales_person === true ? true : false,
      formatter: (_, item) => item?.sales_person ? <span>{item?.sales_person}</span> : 'N/A',
    },
    {
      dataField: "upcomingDay",
      text: "Upcoming Day",
      hidden: parsedArrayList?.upcomingDay === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => item?.upcomingDay ? moment(item?.upcomingDay).add(1, "day")?.format("DD MMM YY") : 'N/A',
    },
    {
      dataField: "paused_date",
      text: "Paused Date",
      hidden: parsedArrayList?.paused_date === true ? true : false || activeProjectTab?.key === 1 ? true : false,
      formatter: (_, item) => item?.paused_date ? moment(item?.paused_date)?.format("DD MMM YY") : 'N/A',
    },
    {
      dataField: 'recurring',
      text: "Recurring",
      hidden: parsedArrayList?.recurring === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#00A355" }}>{!item?.upcomingDay ? 'N/A' : item?.recurring ? formatMoney(item?.recurring) : 0}</span>
        )
      },
    },
    {
      dataField: 'onboard',
      text: "Onboard",
      hidden: parsedArrayList?.onboard === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#8F29E7" }}>{!item?.upcomingDay ? 'N/A' : item?.onboard ? formatMoney(item?.onboard) : 0}</span>
        )
      },
    },
    {
      dataField: 'paused',
      text: "Pause",
      hidden: parsedArrayList?.paused === true ? true : false || activeProjectTab?.key === 1 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#EF2222" }}>{activeProjectTab?.key === 1 && !item?.upcomingDay ? 'N/A' : item?.paused ? formatMoney(item?.paused) : 0}</span>
        )
      },
    },
    {
      dataField: 'monthlyRecRevenue',
      text: <>MRR <ToolTipCustom values="Monthly Recurring Revenue" icons={<i className="ri-information-line"></i>} /></>,
      hidden: parsedArrayList?.monthlyRecRevenue === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#00A355" }}>{!item?.upcomingDay ? 'N/A' : <>₹{item?.monthlyRecRevenue ? formatMoney(item?.monthlyRecRevenue) : '0'}</>}</span>
        )
      },
    },
    {
      dataField: 'newRevenue',
      text: <>NR <ToolTipCustom values="New Revenue" icons={<i className="ri-information-line"></i>} /></>,
      hidden: parsedArrayList?.newRevenue === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#8F29E7" }}>{!item?.upcomingDay ? 'N/A' : <>₹{item?.newRevenue ? formatMoney(item?.newRevenue) : '0'}</>}</span>
        )
      },
    },
    {
      dataField: 'lostRevenue',
      text: <>LR <ToolTipCustom values="Lost Revenue" icons={<i className="ri-information-line"></i>} /></>,
      hidden: parsedArrayList?.lostRevenue === true ? true : false || activeProjectTab?.key === 1 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#EF2222" }}>{activeProjectTab?.key === 1 && !item?.upcomingDay ? 'N/A' : <>₹{item?.lostRevenue ? formatMoney(item?.lostRevenue) : '0'}</>}</span>
        )
      },
    },
    {
      dataField: 'upcomingRevenue',
      text: <>UPR <ToolTipCustom values="Upcoming Revenue" icons={<i className="ri-information-line"></i>} /></>,
      hidden: parsedArrayList?.upcomingRevenue === true ? true : false || activeProjectTab?.key === 0 ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#3E71D7" }}>{!item?.upcomingDay ? 'N/A' : <>₹{item?.upcomingRevenue ? formatMoney(item?.upcomingRevenue) : '0'}</>}</span>
        )
      },
    },
    {
      dataField: "id",
      text: "Action",
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} disabled={!userPermissions?.includes("add_project")} onClick={() => handleProjectShow(item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const teamMembersColumns = [
    {
      dataField: "index",
      text: "Sr. No.",
      headerStyle: { width: 30, minWidth: 30 },
      formatter: (_, item) => (
        <span>{item?.index}.</span>
      ),
    },
    {
      dataField: "full_name",
      text: "Team Member",
      formatter: (_, item) => (
        <div className="project-item text-capitalize">
          <img className='rounded-4' src={item?.profile_url || AvatarImg} alt={item?.full_name} style={{ width: '24px', height: '24px' }} />
          <div className="name-email">{item?.full_name}</div>
        </div>
      ),
    },
    {
      dataField: 'email',
      text: 'Email ID',
    },
    {
      dataField: 'role',
      text: 'Account type',
      formatter: (_, item) => {
        return (
          <>{item?.role ? <span className='text-capitalize'>{item?.role === 'sub_assign_user' ? 'Admin' : item?.role?.replaceAll('_', ' ')}</span> : '-'}</>
        );
      },
    },
    {
      dataField: 'is_active',
      text: 'Status',
      formatter: (_, item) => {
        return (
          <span>
            {item?.is_active == 3 ?
              <span className={item?.is_active == 3 ? 'status-btn pending' : ''}> Pending </span> :
              <button className={`status-btn ${item?.is_active == 1 ? 'active' : 'deactive'}`} disabled={role === 'manager'}>
                {item?.is_active == 1 ? 'Active' : 'Deactive'}
              </button>
            }
          </span>
        );
      },
    },
  ];

  const teamsTabs = [
    { key: "team_project", label: "Team Projects" },
    { key: "team_members", label: "Team Members" },
  ];

  const activeStatusTabs = [
    { key: 1, label: "Active" },
    { key: 0, label: "Deactive" },
  ];

  const GetTeamMemberList = async (id) => {
    setTeamList([]);
    try {
      setTeamLoading(true);
      const { data, status } = await GetAgTeamMemberList(id);
      if (status === 200) {
        const arrList = (data?.data || []).map((item, index) => {
          const user = item?.user || {};
          const [roleObj] = user?.roles || [];
          return {
            index: index + 1,
            profile_url: user.profile_url || "",
            is_active: user.is_active ?? 0,
            email: user.email || "",
            role: roleObj?.name === "sub_assign_user" ? "admin" : roleObj?.name || "",
            full_name: `${user.first_name || ""} ${user.last_name || ""}`.trim(),
            ...item,
          };
        });
        setTeamList(arrList || []);
      }
      setTeamLoading(false);
    } catch (error) {
      setTeamLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (activeTab === 'team_members' && teamItem) {
      GetTeamMemberList(teamItem?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleRefershData = () => {
    if (activeTab === 'team_members' && teamItem) {
      GetTeamMemberList(teamItem?.id);
    } else {
      handleModalShow(selectedCard, teamItem ? teamItem : projectKey)
    }
  }

  const filterTeamProjects = Array.isArray(data)
    ? data?.filter(item => item?.is_active === activeProjectTab?.key)
    : [];

  const tableData = activeTab === 'team_members' ? teamList : (selectedCard === "team_project_insight" && activeTab === 'team_project') || ["revenue_services", "project_services"].includes(selectedCard) ? filterTeamProjects : data

  const tableId = 'project_common';
  const { pagination } = TablePagination(tableData, tableId, 10);

  const columnList = {
    recurring: RecurringColumn,
    onboard: RecurringColumn,
    paused: RecurringColumn,
    unassigned: unassignedColumn,
    on_track: healthColumn,
    at_risk: healthColumn,
    none: healthColumn,
    revenue_services: activeProjectTab?.key === 0 ? revenueDeactiveColumn : revenueColumn,
    project_services: servicesColumn,
    team_project_insight: activeProjectTab?.key === 0 ? teamDeactiveColumn : teamActiveColumn,
    projects: analyticsColumn,
    revenue: analyticsColumn,
  }

  const columnMap = {
    team_members: teamMembersColumns,
    team_project_insight: teamInsightColumns,
    revenue_services: servicesColumns,
    project_services: servicesColumns,
  };

  return (
    <>
      <div className='modal-body agency-dashboard-overview'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={tableData || []}
          columns={columnMap[activeTab] || columnMap[selectedCard] || columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <h5 className="mb-0 text-capitalize">
                    {teamItem?.name || titleData[projectKey]?.title
                      || (["revenue_services", "project_services"].includes(selectedCard) ? projectKey?.replaceAll("_", " ") : "")} {["revenue_services", "project_services"].includes(selectedCard) ? "Service" : teamItem?.name ? "" : ['revenue'].includes(projectKey) ? 'Revenue' : 'Projects'}
                    <span className="total-count-value" style={{ "--bgcolor": titleData[projectKey]?.bgColor, "--color": titleData[projectKey]?.color }} >
                      Total {tableData?.length || 0} {activeTab === 'team_members' ? 'Members' : 'Projects'}
                    </span>
                  </h5>
                  {selectedCard === "team_project_insight" && <div className='team-project-tab'>
                    <ul className='project-nav-tab'>
                      {isArrayValid(teamsTabs)?.map((el) => (
                        <li key={el?.key} className={activeTab === el?.key ? "active" : ""} onClick={() => setActiveTab(el?.key)}>
                          {el?.label}
                        </li>
                      ))}
                    </ul>
                  </div>}
                  <button className='d-flex p-1 text-primary' style={{ border: 0 }} onClick={handleRefershData}>
                    <ToolTipCustom values="Refresh Data" className="text-primary d-flex" icons={<i className="ri-refresh-line"></i>} />
                  </button>
                  <Dropdown className="status-dropdown text-end" autoClose="outside" >
                    <Dropdown.Toggle id="projects-analytics-dropdown" className='btn-sm btn-purple-outline'> Columns <ColoumnsIcon /></Dropdown.Toggle>
                    <Dropdown.Menu className="analytics-dropdown-menu">
                      <AgDashboardToggleList
                        columnList={columnList}
                        {...props.columnToggleProps}
                        tableId={`card_${localStorageKey}`}
                        initialHiddenColumns={[]}
                        activeTab={activeTab}
                        selectedCard={selectedCard}
                        projectKey={projectKey}
                        activeProjectTab={activeProjectTab}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <button type="button" className="modal-btn-close" onClick={handleClose}><i className="ri-close-line"></i></button>
                </div>
                {(selectedCard === "team_project_insight" && activeTab === 'team_project') || ["revenue_services", "project_services"].includes(selectedCard) ? <div className='status-filter-dropdown project-active-deactive-tab'>
                  <SearchSelect
                    options={activeStatusTabs || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.key}
                    onChange={(obj) => setActiveProjectTab(obj)}
                    value={activeProjectTab ?? ''}
                    placeholder="Select status"
                    className="filter-dropdown"
                  />
                </div> : ''}
                <div className="card-table-block">
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(tableData, pagination)}
                    loading={loading || teamLoading}
                    rowStyle={(row, rowIndex) => {
                      if (row.is_active === 0) {
                        return { backgroundColor: '#f5f5f5', opacity: "0.6", filter: "blur(0.5px)" };
                      }
                      return {};
                    }}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>
      <SearchableModal
        backdropClassName="backdrop-overly"
        className="total-user-modal"
        show={showUserModal}
        onHide={handleCloseUser}
        title="Project Team"
        searchValue={searchUserValue}
        setSearchValue={setSearchUserValue}
        selectedItem={selectedItem}
        allLabel="All Users"
        searchKeys={["name"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={item?.team_profile_url || AvatarImg} alt={item?.name} />
            <div className="name-email">
              <p>{item?.name}</p>
            </div>
          </div>
        )}
      />

      <ProjectSettingModal
        updateItem={projectRow}
        handleClose={handleProjectClose}
        setProjectUpdate={false}
        fetchProject={false}
        labelItem={false}
        show={show}
      />
    </>
  )
}

export default RecurringProjectsModal