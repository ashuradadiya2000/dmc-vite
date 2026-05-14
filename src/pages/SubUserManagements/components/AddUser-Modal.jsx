import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AddSubUserDetail, SubProjectList } from '../../../services/user-management';
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap';
import { errorToast, isArrayValid } from '../../../helper';
import AddProjectModal from './AddProject-Modal';
import SearchSelect from '../../../components/select';
import ProjectTable from '../../UserManagements/components/project-table';

const AddUserModalList = ({ fetchUserList, NotAssignUser, setShow, subUserList }) => {
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [selectedUser, setSelectedUser] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [projectLoading, setProjectLoading] = useState(false);
  const [addUser, setAddUser] = useState({
    project_ids: null,
    errors: null,
  });

  const getSubAllProject = async () => {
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
    getSubAllProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProjectClose = () => {
    setSelectedProjects([]);
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }
  const handleAddUser = async () => {
    try {
      let error = {};
      if (!selectedUser || selectedUser?.length == 0) {
        error.id = 'Please select your user!';
      }
      if (!projectsItem || projectsItem?.length == 0) {
        error.project_ids = 'Please select your project!';
      }
      setAddUser({ ...addUser, errors: error });
      if (Object.keys(error)?.length == 0) {
        setIsProcessing(true);
        const projectsArr = isArrayValid(projectsItem)?.map(item => ({ id: item?.itemId ?? null, project_id: item?.id }));
        const payload = {
          project_ids: projectsArr ?? [],
        }
        var { data, status } = await AddSubUserDetail(selectedUser?.id, payload);
        if (status === 200) {
          await fetchUserList();
          await NotAssignUser();
          toast.success(data?.message);
          setShow(false);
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
    setAddUser({});
    setShow(false);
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
                    <div className='row'>
                      <div className='col-md-6'>
                        <div className="mb-3">
                          <label className="form-label">Select User<span className="text-danger">*</span> </label>
                          <SearchSelect
                            options={subUserList}
                            getOptionLabel={(opt) => opt.first_name}
                            getOptionValue={(opt) => opt.id}
                            onChange={(item) => {
                              setSelectedUser(item)
                            }}
                            value={selectedUser}
                            placeholder="Select user"
                            maxMenuHeight={180}
                            className="project-page-select"
                            formatOptionLabel={subUserList => (
                              <div className="project-item text-capitalize">
                                <span>{subUserList?.first_name} {subUserList?.last_name}</span>
                              </div>
                            )}
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.id}</small>}
                        </div>
                      </div>
                    </div>
                    <div className='projects-settings'>
                      <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                      <button className='btn btn-primary btn-sm' onClick={handleProjectShow}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                    </div>
                    {addUser?.errors && <small className="text-danger">{addUser?.errors?.project_ids}</small>}
                    {projectsItem &&
                      <ProjectTable
                        projectsItem={projectsItem}
                        setProjectsItem={setProjectsItem}
                        setSelectedProjects={setSelectedProjects}
                        selectedProjects={selectedProjects}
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
                  <button className='btn btn-primary btn-sm min-100' type="submit" onClick={handleAddUser} disabled={isProcessing}>
                    Apply {isProcessing && <Spinner size='sm' className="ms-2" />}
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
            <h5 className="modal-title">Add projects {selectedProjects?.length > 0 && `(${selectedProjects?.length} selected)`}</h5>
            <button type="button" className="btn-close" onClick={handleProjectClose}></button>
          </div>
          <div className='modal-body'>
            <AddProjectModal
              projects={projects}
              setSelectedProjects={setSelectedProjects}
              selectedProjects={selectedProjects}
              projectLoading={projectLoading}
              setProjectsItem={setProjectsItem}
            />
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

export default AddUserModalList;
