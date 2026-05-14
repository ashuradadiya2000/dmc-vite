import { useEffect, useState } from "react";
import CustomTable from "../../../components/table";
import CustomToggleList from "../../../components/table/custom-toggle-list";
import { Dropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { useLocation, useNavigate } from "react-router-dom";
import { AddProjectBtn, CheckSubscription, clearProjectStorage, errorToast, isArrayValid, menuLocalStorageset, safeBtoa, UrlTooltip } from "../../../helper";
import ProjectSettingModal from "./project-setting";
import { toast } from "react-toastify";
import { deleteProject, ProjectOverviews } from "../../../services/projects";
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO, } from "../../../redux/constants/actionTypes";
import DeleteProjectModal from "../../All-Projects/DeleteModal";
import { useDebounce } from "../../../components/debounce";
import CustomPagination from "../../../components/custom-pagination";
import { ColoumnsIcon, ProjectInsightIcons } from "../../../components/icons/icons";
import { projectUpdateList, servicesColor } from "../defultdata";
import moment from "moment";
import AvatarImg from "../../../assets/images/default-avatar.png";
import ToolTipCustom from "../../../components/tooltip";
import SearchableModal from "../../Teams/components/project-user-modal";
import HealthRow from "./health-row";
import AgencyDateRangePicker from "../datepicker";
import SearchSelect from "../../../components/select";

const MainTable = ({ handleShowAdd, setStatusUpdate = () => { }, agencyNew }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const { expired, varified } = CheckSubscription();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [loading, setLoading] = useState(false);
  const { role, userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem("agency_project_list");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [projectRow, setProjectRow] = useState("");
  const [show, setShow] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectUrlInput, setProjectUrlInput] = useState(null);
  const [projectUrl, setProjectUrl] = useState(null);
  const [projects, setProjects] = useState([]);
  const [projectData, setProjectData] = useState([]);
  const [projectUpdate, setProjectUpdate] = useState(false);
  const [labelShow, setLabelShow] = useState(false);
  const project_page = localStorage.getItem("project_page");
  const [rowParPage, setRowParPage] = useState(project_page ?? "10");
  const [searchValue, setSearchValue] = useState(null);
  const project_modal_off = localStorage.getItem("project_modal_off");
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState([]);
  const [searchUserValue, setSearchUserValue] = useState("");
  const [userKey, setUserKey] = useState("");
  const defaultStart = moment("2023-01-01").startOf("day").toDate();
  const defaultEnd = moment().endOf("day").toDate();
  const [dateList, setDateList] = useState({ start: moment(new Date(defaultStart)).format('YYYY-MM-DD'), end: moment(new Date(defaultEnd)).format('YYYY-MM-DD') });
  const [sortValue, setSortValue] = useState(null);
  const [columnValue, setColumnValue] = useState(null);
  const [selectFilter, setSelectFilter] = useState([{ label: "Active", value: 1 }]);

  const handleShowDeleteModal = (item) => {
    setProjectUrl(item);
    setShowProjectModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setProjectUrlInput(null);
    setProjectUrl(null);
  };

  const handleDeleteProject = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await deleteProject(projectUrl?.id);
      if (status === 200) {
        toast.success(data?.message);
        handleCloseDeleteModal();
        setProjectData(prev => prev?.filter(item => item?.id !== projectUrl?.id));
        setStatusUpdate(true);
        navigate(window.location.pathname + `?checkproject=1&checkplanservices=1`);
        setTimeout(() => {
          navigate(window.location.pathname);
          setStatusUpdate(false);
        }, 200);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  };

  const handleClose = () => {
    ['table_name', 'project_title', 'project_name', 'page_budget_list', 'page_users_list', 'page_checkList_list']?.forEach(key => localStorage.removeItem(key));
    setStatusUpdate(false);
    setLabelShow(false);
    setProjectUpdate(false);
    setShow(false);
  };

  const handleKeywordRankingNavigation = (obj) => {
    localStorage.setItem('toggle_menu', true);
    localStorage.setItem("table_name", btoa(obj?.id));
    localStorage.setItem("project_title", safeBtoa(obj?.title));
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false }, });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null }, });
      menuLocalStorageset();
      localStorage.setItem("project_name", btoa(obj?.url));
      localStorage.setItem("chart_active", "average");
      clearProjectStorage();
      navigate(`/project/${btoa(obj?.id)}/client-dashboard`);
    } else {
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const handleShow = (item) => {
    setProjectUpdate(false);
    setProjectRow(item);
    setShow(true);
  };

  const handleShowLabel = (item) => {
    setLabelShow(true);
    setProjectRow(item);
    setProjectUpdate(false);
    setShow(true);
  };

  useEffect(() => {
    localStorage.setItem("menu_item", "client-dashboard");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  useEffect(() => {
    if (search.get('checkprojecttable') === '1' && userInfo?.is_active == 1) {
      setTimeout(() => {
        fetchProject();
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, userInfo]);

  const fetchProject = async (extraPayload = {}) => {
    try {
      setLoading(true);
      setProjects([]);
      setProjectData([]);
      const payload = {
        per_page: rowParPage ?? "10",
        startDate: moment(dateList?.start).format('YYYY-MM-DD'),
        endDate: moment(dateList?.end).format('YYYY-MM-DD'),
        status: selectFilter?.length > 1 || selectFilter?.length === 0 ? ['all'] : selectFilter?.map((el) => parseInt(el?.value)),
        ...extraPayload,
      };

      const { data, status } = await ProjectOverviews(payload);
      if (status === 200) {
        setProjects(data?.data);
        const arrList = projectUpdateList(data?.data?.data);
        setProjectData(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (expired && varified && userInfo?.is_active == 1) {
      localStorage.setItem("project_page", project_page ?? "10");
      fetchProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified, project_modal_off, projectUpdate, dateList, selectFilter]);

  const searchQuery = useDebounce(searchValue, 500);

  // Search
  useEffect(() => {
    if (searchQuery && searchQuery?.length >= 2) {
      fetchProject({ search: searchQuery });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      fetchProject();
    }
    setSearchValue(e.target.value);
  };

  const handleChangePage = (page) => {
    if (page) {
      fetchProject({ page });
      setSearchValue(null);
    }
  };

  const handleShowRowParPage = (val) => {
    localStorage.setItem("project_page", val);
    setRowParPage(val);
    fetchProject({ per_page: val, search: searchValue });
  };

  useEffect(() => {
    if (columnValue && sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue, columnValue])

  const handleSorting = () => {
    if (columnValue && sortValue) {
      fetchProject({ sortOrder: sortValue, sortColumn: columnValue });
      setSearchValue(null);
    }
  };

  const handleShowUser = (item, key) => {
    let arrList = [];
    if (key === "project_manager") {
      arrList = isArrayValid(item?.service_managers)?.map(el => ({
        full_name: `${el?.first_name ?? ''} ${el?.last_name ?? ''}`.trim(),
        profile_url: el?.profile_url,
        ...el,
      })) || [];
    } else {
      arrList = isArrayValid(item?.project_assign)?.map(el => ({
        full_name: `${el?.user?.first_name ?? ''} ${el?.user?.last_name ?? ''}`.trim(),
        email: el?.user?.email ?? '',
        profile_url: el?.user?.profile_url,
        ...el,
      })) || [];
    }
    setUserKey(key)
    setSelectedItem(arrList);
    setShowUserModal(true);
  };

  const handleCloseUser = () => {
    setSelectedItem([]);
    setShowUserModal(false);
  }

  const columns = [
    {
      dataField: "id",
      text: "Sr no.",
      classes: "ps-3",
      headerClasses: "ps-3",
      headerStyle: { width: 40, minWidth: 40 },
      formatter: (_, item, index) => {
        return <>{index + 1}.</>;
      },
    },
    {
      dataField: "title",
      text: "Company Name",
      sort: true,
      sortFunc: (a, b, order, dataField) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleKeywordRankingNavigation(item)} />
          </>
        );
      },
    },
    {
      dataField: "labels",
      text: "Labels",
      headerStyle: { width: 250, minWidth: 250 },
      hidden: parsedArrayList?.labels === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="labels-wrapper">
            {item?.project_labels?.length > 0 ? <div className="labels-block text-uppercase">
              {isArrayValid(item?.project_labels)?.map((el, i) => {
                return <span className="service-badge" key={i} style={{ "--color": el?.color, "--bg-color": el?.color + '1a' }}>{el?.label}</span>;
              })}
            </div> : ''}
            <button className="add-btn" onClick={() => handleShowLabel(item)}>
              <i className="ri-add-line"></i>
            </button>
          </div >
        );
      },
    },
    {
      dataField: "health",
      text: "Project Health",
      sort: true,
      sortFunc: (a, b, order, dataField) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.health === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <HealthRow item={item} />
          </>
        );
      },
    },
    {
      dataField: "service_managers",
      text: "Project Manager",
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.service_managers === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="assign-member-list">
            {item?.service_managers?.length > 0 ? <>
              {isArrayValid(item?.service_managers)?.slice(0, 5)?.map((el, i) => {
                return (
                  <ToolTipCustom values={<div className="text-capitalize">{el?.first_name ?? ''} {el?.last_name ?? ''}</div>} icons={<img key={i} src={el?.profile_url ? el?.profile_url : AvatarImg} alt="" />} />
                );
              })}
              <span className="text-primary read-more-list custom-tooltip" onClick={() => handleShowUser(item, 'project_manager')}>
                <i className="ri-information-line font-size-16"></i>
                <span className="hover-tooltip">Project Manager List</span>
              </span>
            </> : '-'}
          </div>
          // <span className="text-capitalize">{item?.full_name ? item?.full_name : "-"}</span>
        );
      },
    },
    {
      dataField: "project_assign",
      text: "Member",
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.project_assign === true ? true : false,
      formatter: (_, item) => {
        return <div className="assign-member-list">
          {item?.project_assign?.length > 0 ? <>
            {isArrayValid(item?.project_assign)?.slice(0, 5)?.map((el, i) => {
              return (
                <ToolTipCustom values={<div className="text-capitalize">{el?.user?.first_name ?? ''} {el?.user?.last_name ?? ''}</div>} icons={<img key={i} src={el?.user?.profile_url ? el?.user?.profile_url : AvatarImg} alt="" />} />
              );
            })}
            <span className="text-primary read-more-list custom-tooltip" onClick={() => handleShowUser(item, 'project_assign')}>
              <i className="ri-information-line font-size-16"></i>
              <span className="hover-tooltip">Project Assign List</span>
            </span>
          </> : '-'}
        </div>
      },
    },
    {
      dataField: "project_budgets",
      text: "Services",
      headerStyle: { width: 230, minWidth: 230 },
      hidden: parsedArrayList?.project_budgets === true ? true : false,
      formatter: (_, item) => {
        return <span className='gap-1 flex-wrap'>
          {item?.project_budgets?.length > 0 ? isArrayValid(item?.project_budgets)?.map((el, i) => {
            let colors = servicesColor?.find(ele => ele?.value === el?.service);
            if (!colors) {
              if (!projectData[el?.service]) {
                const nextColor = servicesColor[Object.keys(projectData).length % servicesColor.length];
                projectData[el?.service] = nextColor;
              }
              colors = projectData[el?.service];
            }
            return (
              <span className="service-badge text-uppercase" key={i} style={{ "--color": colors?.color, "--bg-color": colors?.bgColor }}>{el?.service?.replaceAll('_', ' ')}</span>
            );
          }) : '-'}
        </span>
      },
    },
    {
      dataField: "keyword_total",
      text: "Total Keyword",
      sort: true,
      sortFunc: (a, b, order, dataField) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#00A355" }}>{item?.keyword_total ? item?.keyword_total : "-"}</span>
        );
      },
    },
    {
      dataField: "start_date",
      text: "Start Date",
      sort: true,
      sortFunc: (a, b, order, dataField) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.start_date === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.start_date ? moment(item?.start_date)?.format("DD MMM YY") : "-"}</>
        );
      },
    },
    // {
    //   dataField: "se_progress",
    //   text: "SEO Progress",
    //   headerStyle: { width: 170, minWidth: 170 },
    //   hidden: parsedArrayList?.se_progress === true ? true : false,
    //   formatter: (_, item) => {
    //     return (
    //       <>
    //         <div className="text-nowrap">
    //           {/* <div className="progress table-progress me-2">
    //             <div className="progress-bar positive" role="progressbar" style={{ width: `${item?.se_progress}%`, backgroundColor: `#5BD982`, }} aria-valuenow={item?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
    //           </div> */}
    //           {item?.se_progress ? item?.se_progress : 0}%
    //         </div>
    //       </>
    //     );
    //   },
    // },
    {
      dataField: "is_active",
      text: "Project Status",
      // sort: true,
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.is_active === true ? true : false,
      formatter: (_, item) => {
        const style = item?.is_active === 1 ? { "--color": "#409261", "--bg-color": "#E9FFEF" } : { "--color": "#F00404", "--bg-color": "#FFE1E1" };
        return (
          <><span className={`service-badge text-capitalize`} style={style}>{item?.is_active === 1 ? 'Active' : 'DeActive'}</span></>
        );
      },
    },
    {
      dataField: "table_name",
      text: "Action",
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.table_name === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} disabled={!userPermissions?.includes("add_project")} onClick={() => handleShow(item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className={`text-danger p-1 ${role === "super_admin" ? " disabled" : ""}`} onClick={() => handleShowDeleteModal(item)} disabled={!userPermissions?.includes("add_project") || role === "super_admin"} style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = "agency_project_list";

  const statusFilter = [
    // { label: "All", value: "all" },
    { label: "Active", value: 1 },
    { label: "DeActive", value: 0 },
  ]
  return (
    <div className="agency-dashboard-overview" id="project_insight">
      <div className="card card-body team-insight-card mb-0">
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={projectData || []}
          columns={columns}
          columnToggle
        >
          {(props) => (
            <>
              <div className='title-block flex-wrap'>
                <div className='icons'><ProjectInsightIcons /></div>
                <span className='icons-title me-4'>Project Insight</span>
                <div className="status-filter-dropdown">
                  <label className="select-label">Projects Status:</label>
                  <SearchSelect
                    isMulti
                    closeMenuOnSelect={false}
                    options={statusFilter || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    onChange={(obj) => setSelectFilter(obj)}
                    value={selectFilter ?? ''}
                    placeholder="Select status"
                    className="filter-dropdown"
                  />
                </div>
                <div className="searchbar-block ms-auto">
                  <input
                    type="search"
                    className="form-control"
                    placeholder="Search..."
                    disabled={loading}
                    value={searchValue ?? ""}
                    onChange={handleSearchChange}
                  />
                </div>
                <AgencyDateRangePicker
                  className="agency-new-datepicker"
                  agencyNew={true}
                  filterApplies="This date filter only applies to the  project creation date."
                  callback={(start, end, _, periodvalue) => {
                    setDateList({ start, end });
                  }}
                />
                <div className="download-column-block">
                  {!agencyNew && <AddProjectBtn onClick={handleShowAdd} />}
                  <Dropdown className="status-dropdown text-end" autoClose="outside" >
                    <Dropdown.Toggle id="projects-analytics-dropdown" className='btn-sm btn-purple-outline'> Columns <ColoumnsIcon /></Dropdown.Toggle>
                    <Dropdown.Menu className="analytics-dropdown-menu">
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={tableId}
                        initialHiddenColumns={["url"]}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="card-table-block agency-table">
                <CustomTable
                  {...props.baseProps}
                  // pagination={pagination}
                  loading={loading}
                  rowStyle={(row, rowIndex) => {
                    if (row.is_active === 0) {
                      return { backgroundColor: '#f5f5f5', opacity: "0.6", filter: "blur(0.5px)" };
                    }
                    return {};
                  }}
                />
              </div>
            </>
          )}
        </ToolkitProvider>
        <div className='row g-3 align-items-center mt-1'>
          <div className='col'>
            <div className='show-pagination-block'>
              <select className="form-control form-select" disabled={loading} value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="0">Show All</option>
              </select>
            </div>
          </div>
          <div className='col-md-8'>
            <CustomPagination data={projects} handleChangePage={handleChangePage} disabled={loading} all_dashboard={true} />
          </div>
        </div>
      </div>
      <ProjectSettingModal
        updateItem={projectRow}
        handleClose={handleClose}
        setProjectUpdate={setProjectUpdate}
        fetchProject={fetchProject}
        labelItem={labelShow}
        show={show}
        agency_dashboard={true}
        setStatusUpdate={setStatusUpdate}
      />
      <DeleteProjectModal
        show={showProjectModal}
        onHide={handleCloseDeleteModal}
        handleDeleteProject={handleDeleteProject}
        deleteloading={deleteloading}
        setProjectUrlInput={setProjectUrlInput}
        projectUrlInput={projectUrlInput}
        projectUrl={projectUrl}
      />

      <SearchableModal
        className="total-user-modal"
        show={showUserModal}
        onHide={handleCloseUser}
        title={userKey === "project_manager" ? 'Project Manager' : "Project assign User"}
        searchValue={searchUserValue}
        setSearchValue={setSearchUserValue}
        selectedItem={selectedItem}
        allLabel="All Users"
        searchKeys={["full_name", "user.email"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={item?.profile_url ? item?.profile_url : AvatarImg} alt={item?.full_name || "User"} />
            <div className="name-email">
              <p>{item?.full_name}{item?.service ? <ToolTipCustom tooltipClass="text-uppercase" values={item?.service?.replaceAll('_', ' ')} icons={<i className="ri-information-line"></i>} /> : ''}</p>
              {item?.email ? <strong className="ms-2">({item?.email})</strong> : ''}
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default MainTable;
