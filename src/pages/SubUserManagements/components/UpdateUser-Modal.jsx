import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { userDataShow, SubProjectList, UpdateSubUserDetail } from '../../../services/user-management';
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap';
import { errorToast, getFaviconUrl, isArrayValid } from '../../../helper';
import { useSelector } from 'react-redux';
import ProjectTable from '../../UserManagements/components/project-table';

const UpdateUserModalList = ({ itemId, fetchUserList, setUpdateShow, userRole }) => {
  const { token } = useSelector((state) => state?.user);
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [projectLoading, setProjectLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [updateUser, setUpdateUser] = useState({
    project_ids: null,
    errors: null,
  });
  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId]);
  const fetchById = async () => {
    try {
      var { data, status } = await userDataShow(itemId);
      if (status === 200) {
        setUpdateUser(data?.data);
        if (Array.isArray(data?.data?.project_assigns) && data?.data?.project_assigns?.length > 0) {
          setProjectsList(data?.data?.project_assigns);
        }
      }
    } catch (error) {

    }
  };
  const getAllProject = async () => {
    try {
      setProjectLoading(true);
      const { data, status } = await SubProjectList();
      if (status === 200) {
        setProjects(data?.data);
      }
      setProjectLoading(false);
    } catch (error) {
      setProjectLoading(false);

    }
  };
  useEffect(() => {
    getAllProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const matchedProjects = projectsList?.map(item => {
      const project = projects?.find(project => project?.id == item?.project_id);
      if (project) {
        return {
          itemId: item?.id,
          ...project
        };
      }
      return null;
    }).filter(Boolean);
    setSelectedProjects(matchedProjects);
    setProjectsItem(matchedProjects);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects, projectsList]);

  const handleProjectClose = () => {
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }
  const handleUpdateUser = async () => {
    try {
      let error = {};
      if (!projectsItem || projectsItem?.length == 0) {
        error.project_ids = 'Please select your project!';
      }
      setUpdateUser({ ...updateUser, errors: error });
      if (Object.keys(error)?.length == 0) {
        setIsProcessing(true);
        const projectsArr = isArrayValid(projectsItem)?.map(item => ({ id: item?.itemId ?? null, project_id: item?.id }));
        const payload = {
          project_ids: projectsArr ?? [],
        }
        var { data, status } = await UpdateSubUserDetail(itemId, payload);
        if (status === 200) {
          await fetchUserList();
          toast.success(data?.message);
          setUpdateShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
    } catch (error) {
      errorToast(error);
    }
    setIsProcessing(false);
  };
  const handleCancel = () => {
    setSelectedProjects([]);
    setUpdateUser({});
    setUpdateShow(false);
  };

  const toggleSelectProject = (project) => {
    const projectId = project?.id;
    if (selectedProjects.some((ele) => ele?.id === projectId)) {
      setSelectedProjects(selectedProjects.filter((el) => el.id !== projectId));
    } else {
      setSelectedProjects([...selectedProjects, project]);
    }
  };
  const handleSelectAll = () => {
    if (selectedProjects?.length === projects?.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(projects);
    }
  };
  return (
    <>
      <Tab.Container id="left-tabs-example" defaultActiveKey="1">
        <Row>
          <Col lg={4} xl={3}>
            <Nav variant="pills" className="flex-lg-column tab-siderbar">
              <Nav.Item>
                <Nav.Link eventKey="1"><span>Access to projects</span></Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          <Col lg={8} xl={9}>
            <Tab.Content>
              <Tab.Pane eventKey="1">
                <div className='tab-content-block'>
                  <div className='tab-title'>Access to projects</div>
                  <div className='tab-body'>
                    <div className='projects-settings'>
                      <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                      <button className='btn btn-primary btn-sm' onClick={handleProjectShow}>
                        <i className="ri-add-line me-1 font-size-16"></i>Add projects
                      </button>
                    </div>
                    {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.project_ids}</small>}
                    {projectsItem &&
                      <ProjectTable
                        projectsItem={projectsItem}
                        setProjectsItem={setProjectsItem}
                        setSelectedProjects={setSelectedProjects}
                        selectedProjects={selectedProjects}
                        userRole={userRole}
                      />}
                  </div>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
      <div className='user-modal-footer'>
        <Row>
          <Col className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
            <Row>
              <Col lg={4} xl={3}></Col>
              <Col lg={8} xl={9}>
                <div className='card-footer'>
                  <button className='btn btn-secondary btn-sm min-100 me-2' onClick={handleCancel}>Cancel</button>
                  <button className='btn btn-primary btn-sm min-100' type="button" onClick={handleUpdateUser} disabled={isProcessing}>
                    Submit {isProcessing && <Spinner size='sm' className="ms-2" />}
                  </button>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
      <Modal backdropClassName="backdrop-overly" className="add-team-modal" size={'lg'} show={projectShow} onHide={handleProjectClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add projects {selectedProjects?.length > 0 && `(${selectedProjects.length} selected)`}</h5>
            <button type="button" className="btn-close" onClick={handleProjectClose}></button>
          </div>
          <div className='modal-body'>
            <div className='searchbar-block'>
              <input
                type="search"
                className="form-control"
                placeholder='Search'
                value={searchValue?.trimStart()}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <div className='projects-list'>
              {projectLoading ? <div className="google-loading"><Spinner animation="border" size='sm' variant="secondary" /></div> : <>
                <div className={`project-list-item selectall-project ${selectedProjects?.length === projects?.length && 'active'}`} onClick={() => handleSelectAll(projects)} >
                  <div className="project-item">
                    <i className="ri-stack-line me-2"></i>All Projects<div className="project-item-count">{projects?.length > 0 && projects?.length}</div>
                    <span className='icon-check'><i className="ri-check-line"></i></span>
                  </div>
                </div>
                {isArrayValid(projects?.filter(({ url, title }) => [url, title].some(val => val?.toLowerCase().includes(searchValue?.toLowerCase() || ''))) || [])?.map((item, i) => {
                  const isActive = selectedProjects?.find((el) => el?.id == item?.id);
                  return (
                    <>
                      <div
                        className={`project-list-item ${isActive ? 'active' : ''} ${selectedProjects?.length === projects?.length ? 'disabled' : ''}`}
                        key={i}
                        onClick={() => toggleSelectProject(item)}
                      >
                        <div className="project-item">
                          <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
                          <p>{item?.title}<span className="project-subtext">{item?.url ? <>({item?.url})</> : ''}</span></p>
                          <span className='icon-check'><i className="ri-check-line"></i></span>
                        </div>
                      </div>
                    </>
                  );
                })}
              </>}
            </div>
          </div>
          <div className='modal-footer'>
            <button className='btn btn-secondary btn-sm min-100' onClick={handleProjectClose}>Cancel</button>
            <button className='btn btn-primary btn-sm min-100' onClick={() => { setProjectShow(false); setProjectsItem(selectedProjects) }}>Apply</button>
          </div>
        </>
      </Modal>
    </>
  );
};

export default UpdateUserModalList;
