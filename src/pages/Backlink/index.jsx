import React, { useEffect, useState } from 'react'
import PageTopheader from '../../components/connection-card/top-header'
import { BacklinkIcons } from '../../components/icons/icons'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { BreadcrumbList, CreateProjectBtn, errorToast, isArrayValid, ProjectSettingBtn, safeAtob } from '../../helper'
import DetailsPage from './components/details'
import { Modal } from 'react-bootstrap'
import BacklinkCrawlingPopup from './crawling-popup'
import ConnectionCards from '../../components/connection-card/connection-box'
import DashboardPage from './components/dashboard'
import { BacklinkCaptain, BacklinkConnect, GetDashboardList } from '../../services/backlink'
import { useSelector } from 'react-redux'
import SeoExpiredCard from '../../components/expired-card/seo-card'
import ProjectSettingModal from '../AgencyDashboard/components/project-setting'
import ProjectUserModal from '../../components/project-user-modal'
import AISummaryCard from '../../components/summary-ai'
import moment from 'moment'

const BacklinkPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const [status, setStatus] = useState('dashboard');
  const project_name = atob(localStorage.getItem('project_name'));
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const backlink_status = localStorage.getItem('backlink_status');
  const [backlinkStatus, setBacklinkStatus] = useState(backlink_status);
  const [compareItem, setCompareItem] = useState('');
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const backlink_expiry = localStorage.getItem('backlink_expiry');
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [openCollapse, setOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);
  const [aiError, setAiError] = useState(null);
  const [recrawlStatus, setRecrawlStatus] = useState(false);
  const [selectProject, setSelectProject] = useState([]);

  useEffect(() => {
    setOpenCollapse(null);
    setAiData(null);
    setAiError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const storedValue = localStorage.getItem('backlink_status');
    if (storedValue) {
      setBacklinkStatus(parseInt(storedValue));
    }
  }, [backlinkStatus]);

  const handleShow = (value) => {
    setShow(true)
    if (value) {
      setRecrawlStatus(true);
    }
  };

  const mainTabItems = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'details', label: 'Details' },
    // { key: 'opportunities', label: 'Opportunities' }
  ];

  useEffect(() => {
    if (backlink_expiry === 'true' || role === 'super_admin') {
      GetBacklinkFlag();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, backlink_expiry]);

  const GetBacklinkFlag = async () => {
    try {
      var { data, status } = await BacklinkConnect(atob(id));
      if (status === 200) {
        setBacklinkStatus(data.data?.status);
        localStorage.setItem('backlink_status', parseInt(data.data?.status));
        if (data.data?.status == 1 || data.data?.status == 2) {
          fetchBacklinkData(atob(id));
        }
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  const fetchBacklinkData = async (project_id) => {
    try {
      if (project_id) {
        const payload = {
          project_ids: [project_id],
        }
        const { data, status } = await GetDashboardList(payload);
        if (status === 200) {
          if (data?.data?.length > 0) {
            setSelectProject(data?.data[0]);
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleSubmitCaptain = async (key) => {
    const isCurrentlyOpen = openCollapse === key;
    if (isCurrentlyOpen) {
      setOpenCollapse(null);
      return;
    }
    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setOpenCollapse(key);
    try {
      const { data, status } = await BacklinkCaptain(atob(id));
      if (status === 200) {
        setAiData(data?.data);
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        setAiError(error?.response?.data?.message);
      }
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 3000);
    }
  };
  return (
    <>
      {backlink_expiry === 'false' ? <SeoExpiredCard /> :
        <>
          {backlinkStatus == 0 && <>
            <h5 className='mb-3'>Connections</h5>
            <div className='row'>
              <div className='col-lg-6 col-xxl-5'>
                <ConnectionCards
                  imageSrc={require('../../assets/images/connections/backlink.webp')}
                  title="Backlink"
                  btnText="Backlink"
                  role={role}
                  connectAction={handleShow}
                  noPermissions={!userPermissions.includes('backlinks')}
                />
              </div>
            </div>
          </>
          }
          {(backlinkStatus == 1 || backlinkStatus == 2) &&
            <div className='connections-wrapper backlink-wrapper'>
              <div className='title-list-block mb-2'>
                <BreadcrumbList
                  className="mb-0"
                  pageName={status === "dashboard" ? 'Backlink Dashboard' : status?.replaceAll('_', ' ')}
                  color="#2D023D"
                />
                <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                <ProjectSettingBtn handleShow={setCreateProject} />
              </div>
              <PageTopheader
                urlName={project_title}
                projectName={project_name}
                bgColor="90deg, #2D023D 0%, #2D023D 30%, #2d023d75 100%"
                pageName={<h5><strong>Backlink</strong></h5>}
                iconName={<BacklinkIcons fill="#ffffff" />}
                disconnectBtn={<>
                  {selectProject?.updated_at ? <span className='crawled-date p-2 d-inline-block'>Last Crawled : {selectProject?.updated_at ? moment(selectProject?.updated_at).format("DD MMM YYYY") : ''}</span> : ''}
                  <button className='btn btn-primary btn-task recrawl-btn btn-sm' disabled={!userPermissions.includes('website_audit')} onClick={() => handleShow("recrawl")} type="button">
                    Recrawl
                  </button>
                </>
                }
              />
              {backlinkStatus == 2 &&
                <>
                  <div className='audit-setting-crawling'>
                    <div className='image-block'>
                      <img src={require('../../assets/images/plane-takeoff.webp')} alt="" />
                    </div>
                    <span>Just a moment! We’re pulling in your backlinks now.</span>
                  </div>
                </>
              }

              {backlinkStatus == 1 && <>
                <AISummaryCard
                  title="Would you like to review your current backlinks and spot any toxic ones?"
                  openCollapse={openCollapse}
                  collapseKey="summary-ai"
                  loading={loadingMap["summary-ai"]}
                  handleActionBtn={handleSubmitCaptain}
                  contentText={aiData}
                  errorContent={aiError}
                />
                <div className='link-tab-block'>
                  <ul className='link-tab-list'>
                    {isArrayValid(mainTabItems)?.map(item => (
                      <li key={item?.key} className={status === item?.key ? 'active' : ''}
                        onClick={() => {
                          setStatus(item?.key);
                          localStorage.setItem('backlink_tab', 'backlinks');
                          ["anchor_text", "domain_trust", "domain_zone", "dofollow_nofollow"]?.forEach(key => localStorage.removeItem(key));
                          if (item?.key === 'details') {
                            navigate(`/project/${id}/backlink?mode=${'backlinks'}`)
                          }
                        }}
                      >
                        {item?.label}
                      </li>
                    ))}
                  </ul>
                </div>
                {status === "dashboard" && backlinkStatus == 1 && <DashboardPage backlinkStatus={backlinkStatus} setStatus={setStatus} setCompareItem={setCompareItem} compareItem={compareItem} />}
                {status === "details" && backlinkStatus == 1 && <DetailsPage backlinkStatus={backlinkStatus} compareItem={compareItem} project_name={project_name} />}
              </>
              }
            </div>
          }
        </>}
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">{recrawlStatus ? 'Recrawl' : ''} Backlink Analysis</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <BacklinkCrawlingPopup
            setShow={setShow}
            GetBacklinkFlag={GetBacklinkFlag}
            backlink_page={true}
            recrawlStatus={recrawlStatus}
          />
        </div>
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

export default BacklinkPage