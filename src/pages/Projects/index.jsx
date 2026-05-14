import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { changeProjectStatus, deleteProject, getProjectList } from '../../services/projects';
import { CheckSubscription, clearProjectStorage , errorToast, menuLocalStorageset, PermissionsList, safeBtoa } from '../../helper';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../redux/constants/actionTypes';
import AddProject from './AddProject';
import UpdateProject from './UpdateProject';
import ListTable from './components/list-table';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useDebounce } from '../../components/debounce';
import copy from "copy-to-clipboard";
import CustomPagination from '../../components/custom-pagination';
import DashboardAddProject from '../../components/dashbord-add-project';

export default function Projects() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userPermissions } = useSelector((state) => state?.user);
  const [projects, setProjects] = useState([]);
  const [isUpdated, setIsUpdated] = useState(false);
  const [projectId, setProjectId] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showProjectId, setShowProjectId] = useState(false);
  const [projectUrl, setProjectUrl] = useState(null);
  const [projectUrlInput, setProjectUrlInput] = useState(null);
  const { expired, varified } = CheckSubscription();
  const [loading, setLoading] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const { userInfo } = useSelector((state) => state);
  const [searchValue, setSearchValue] = useState(null);
  const project_page = localStorage.getItem('project_page');
  const [rowParPage, setRowParPage] = useState(project_page ?? '10');
  const signup_email = atob(localStorage.getItem('signup_email'));
  const user_id = atob(localStorage.getItem('user_id'));
  const [modalShow, setModalShow] = useState(false);
  const [newProject, setNewProject] = useState(false);
  const handleCloseNewProject = () => setNewProject(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const menu_item = localStorage.getItem('menu_item');

  useEffect(() => {
    if (signup_email === userInfo?.userInfo?.email) {
      setModalShow(true);
    }
    if (user_id == userInfo?.userInfo?.id) {
      setModalShow(true);
    }
    if (!menu_item) {
      localStorage.setItem("menu_item", 'detail');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  useEffect(() => {
    if (expired && varified && userInfo?.userInfo?.is_active == 1) {
      localStorage.setItem('project_page', project_page ?? '10');
      fetchProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified, isUpdated]);

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchProject(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const fetchProject = async () => {
    try {
      setLoading(true);
      const { data, status } = await getProjectList(rowParPage);
      if (status === 200) {
        setProjects(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const handleDeleteProject = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await deleteProject(showProjectId);
      if (status === 200) {
        toast.success(data?.message);
        setIsUpdated((state) => !state);
        handleCloseDeleteModal();
        setProjectUrlInput('');
        setProjectUrl(null);
        localStorage.removeItem('project_name');
        navigate(window.location.pathname + '?checkproject=1&checkuser=1')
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

  const handleActive = async (id) => {
    try {
      const { data, status } = await changeProjectStatus(id);
      if (status === 200) {
        toast.success(data?.message);
        await fetchProject();
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleKeywordRankingNavigation = (obj) => {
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
      clearProjectStorage ();
      const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));
      if (hasValidPermission) {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      } else {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}`);
      }
    } else {
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const handleCloseAdd = () => setShowAdd(false);

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  const handleCloseUpdate = () => setShowUpdate(false);

  const handleShowUpdate = (id) => {
    setProjectId(id);
    setShowUpdate(true);
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setProjectUrlInput(null);
  }

  const handleShowDeleteModal = (id, title) => {
    setProjectUrl(title);
    setShowProjectId(id);
    setShowProjectModal(true);
  };

  const handleChangePage = async (label) => {
    setProjects([]);
    // setSearchValue(null);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await getProjectList(rowParPage ?? "10", searchValue, label);
        if (status === 200) {
          setProjects(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  }

  const handleShowRowParPage = async (val) => {
    setProjects([]);
    // setSearchValue(null);
    localStorage.setItem('project_page', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await getProjectList(val, searchValue, '')
      if (status === 200) {
        setProjects(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  }

  const handleSearchProject = async (e) => {
    try {
      if (e) {
        setSearchValue(e);
        const { status, data } = await getProjectList(rowParPage ?? "10", e, '');
        if (status === 200) {
          setProjects(data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      fetchProject();
    }
    setSearchValue(e.target.value);
  };

  const textRef = useRef();
  const [copyMessage, setCopyMessage] = useState('');
  const copyToClipboard = () => {
    let copyText = textRef.current.value;
    let isCopy = copy(copyText);
    if (isCopy) {
      setCopyMessage('Copied!');
      setTimeout(() => {
        setCopyMessage('');
      }, 4000);
    }
  };
  const handleProjectModalOpen = () => {
    setModalShow(false);
    // setShowAdd(true);
    setNewProject(true);
    ['project_name', 'table_name', 'project_title', 'signup_email']?.forEach(key => localStorage.removeItem(key));
  }
  const handleschedule = () => {
    setModalShow(false);
    localStorage.removeItem("signup_email");
    window.open('https://www.dmcockpit.com/schedule-demo', '_blank');
  }

  return (
    <>

      <div className="breadcrumb">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li>Projects</li>
      </div>
      <ListTable
        data={projects}
        fetchProject={fetchProject}
        handleKeywordRankingNavigation={handleKeywordRankingNavigation}
        handleActive={handleActive}
        handleShowUpdate={handleShowUpdate}
        handleShowDeleteModal={handleShowDeleteModal}
        handleShowAdd={handleShowAdd}
        loading={loading}
        searchValue={searchValue}
        handleSearchChange={handleSearchChange}
      />
      <div className='row g-3 align-items-center mt-1'>
        <div className='col'>
          <div className='show-pagination-block'>
            <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="0">Show All</option>
            </select>
          </div>
        </div>
        <div className='col-md-8'>
          <CustomPagination data={projects} handleChangePage={handleChangePage} />
        </div>
      </div>

      <Modal
        backdropClassName="backdrop-overly"
        className="delete-keyword-modal"
        show={showProjectModal}
        onHide={handleCloseDeleteModal}
        size={'md'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Delete Project </h5>
            <button type="button" className="btn-close" onClick={handleCloseDeleteModal} ></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <div className="mb-3">
                <label className="mb-2 font-size-16">
                  Are you went sure Delete this Project?
                </label>
                <input
                  type="text"
                  value={projectUrlInput}
                  className="form-control"
                  placeholder="Please Enter Company Name"
                  onChange={(e) => setProjectUrlInput(e.target.value)}
                />
              </div>
              <div className='project-name-link'>
                <input
                  readOnly
                  placeholder="project name"
                  type="text"
                  className='form-control'
                  value={projectUrl}
                  ref={textRef}
                />
                <OverlayTrigger overlay={<Tooltip className="url-tooltip">{copyMessage ? copyMessage : 'Copy to Clipboard'}</Tooltip>}>
                  <span onClick={copyToClipboard} className='copy-btn'><i className="ri-file-copy-line"></i></span>
                </OverlayTrigger>
              </div>
            </div>
            <div className="action-btn text-end">
              <button className={deleteloading ? 'btn btn-danger btn-sm disabled' : 'btn btn-danger btn-sm'} type="button" disabled={projectUrlInput === projectUrl ? false : true}
                onClick={handleDeleteProject}>Yes, Delete Project
                {deleteloading && <Spinner className="ms-2" size='sm' />}
              </button>
            </div>
          </div>
        </>
      </Modal>
      <Modal show={showAdd} onHide={handleCloseAdd} size="xl" centered className='project-modal add-user-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4 className='mb-0'>Add Project Details</h4>
                  <div className='close-icon' onClick={handleCloseAdd}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <div className='modal-card-body p-4'>
                  <AddProject setIsUpdated={setIsUpdated} setShowAdd={setShowAdd} fetchProject={fetchProject} project_page={true} />
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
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
      <Modal show={newProject} onHide={handleCloseNewProject} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseNewProject}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject setIsUpdated={setIsUpdated} setShowAdd={setNewProject} setUserModalShow={setUserModalShow} first_project={true} />
          </div>
        </>
      </Modal>
    </>
  );
}
