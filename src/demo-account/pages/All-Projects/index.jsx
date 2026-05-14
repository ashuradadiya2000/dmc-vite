import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import ListTable from './components/list-table';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import moment from 'moment';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import copy from 'copy-to-clipboard';
import { projectDataList } from './data';
import DashboardAddProject from '../../components/dashbord-add-project';
import { clearProjectStorage, menuLocalStorageset } from '../../../helper';

export default function AllProjectsDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showAdd, setShowAdd] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [projectData, setProjectData] = useState([]);
  const menu_item = localStorage.getItem('menu_item');
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectUrl, setProjectUrl] = useState(null);
  const [projectUrlInput, setProjectUrlInput] = useState(null);
  const project_modal = localStorage.getItem('project_modal');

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
  }, []);

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  useEffect(() => {
    setProjectData(projectDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectDataList]);

  const handleKeywordRankingNavigation = (obj) => {
    localStorage.setItem('toggle_menu', true);
    localStorage.setItem('table_name', btoa(obj?.id));
    localStorage.setItem('project_title', btoa(obj?.title));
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
      navigate(`/demo/project/${btoa(obj?.id)}/${menu_item}`);
    } else {
      navigate(`/demo/project/${btoa(obj?.id)}/connections`);
    }
  };

  const handleShowDeleteModal = (item) => {
    setProjectUrl(item?.title);
    setShowProjectModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setProjectUrlInput(null);
  }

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

  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/project">Dashboard</Link></li>
        <li>Project</li>
      </div>
      <ListTable
        projectData={projectData}
        handleShowAdd={handleShowAdd}
        setDateList={setDateList}
        handleKeywordRankingNavigation={handleKeywordRankingNavigation}
        handleShowDeleteModal={handleShowDeleteModal}
      />
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject/>
          </div>
        </>
      </Modal>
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
                  Are you want sure Delete this Project?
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
              <button className='btn btn-danger' type="button"
                >Yes, Delete Project
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
}
