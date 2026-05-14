import React, { useEffect, useState } from 'react';
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap';
import { generateRandomPassword, isArrayValid } from '../../../../helper';
import AddProjectModal from './AddProject-Modal';
import ProjectTable from './project-table';
import { defultPermissions, updatePermissions } from '../data';
import { projectArrayList } from '../../../components/Header/data';

const AddUserModalList = ({ setShow, roleData, roleLoading }) => {
  const [permissionData, setPermissionData] = useState([]);
  const [selectedBtn, setSelectedBtn] = useState(0);
  const [selectDesignation, setSelectDesignation] = useState('manager');
  const [designationError, setDesignationError] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [addPassword, setAddPassword] = useState('');
  const [selectPermissions, setSelectPermissions] = useState([]);
  const [projectLoading, setProjectLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [checkNotification, setCheckNotification] = useState(true);
  const [mailNotification, setMailNotification] = useState({
    daily_key_ranking: true,
    google_ads_daily_report: true,
    seo_audi_report: true
  });
  const [addUser, setAddUser] = useState({
    first_name: null,
    last_name: null,
    email: null,
    password: null,
    designation: null,
    permissions: null,
    project_ids: null,
    notifications: {
      daily_key_ranking: null,
      google_ads_daily_report: null,
      seo_audi_report: null
    },
    mail_notification: null,
    errors: null,
  });

  useEffect(() => {
    const currentList = defultPermissions && Object.entries(defultPermissions)?.map(([accessName, values]) => {
      return {
        accessName,
        accessData: values
      };
    });
    const allPermissionName = currentList?.flatMap(item => item?.accessData?.map(accessItem => accessItem?.name));
    setSelectPermissions(allPermissionName)
    setPermissionData(currentList);
    setProjects(projectArrayList)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleProjectClose = () => {
    setSelectedProjects([]);
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }

  const handlePrevious = () => {
    setCurrentStep(prevStep => prevStep - 1);
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setAddUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
    }));
  };

  const handleCheckNotification = (e) => {
    const { name, checked } = e.target;
    setMailNotification(prevCheckboxes => ({
      ...prevCheckboxes,
      [name]: checked
    }));
  };

  const handleGeneratePassword = () => {
    const newPassword = generateRandomPassword();
    setAddPassword(newPassword);
  };
  const handlePermissionChange = (item) => {
    const isSelected = selectPermissions.includes(item?.name);
    if (isSelected) {
      setSelectPermissions(selectPermissions?.filter((el) => el !== item?.name));
    }
    else {
      setSelectPermissions([...selectPermissions, item?.name]);
    }
  };
  const handleCancel = () => {
    setSelectPermissions([]);
    setSelectedProjects([]);
    setAddPassword('');
    setAddUser({});
    setShow(false);
  };
  const handleTabChange = (eventKey) => {
    setCurrentStep(parseInt(eventKey));
  };
  const handleNext = () => {
    setCurrentStep(prevStep => prevStep + 1);
  };
  return (
    <>
      <Tab.Container id="left-tabs-example" defaultActiveKey="1" activeKey={currentStep?.toString()} onSelect={handleTabChange}>
        <Row>
          <Col lg={4} xl={3}>
            <Nav variant="pills" className="flex-lg-column tab-siderbar">
              <Nav.Item>
                <Nav.Link eventKey="1"><span>Account Settings</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="2"><span>User Permissions</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="3"><span>Access to projects</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="4"><span>Mail Notifications</span></Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          <Col lg={8} xl={9}>
            <Tab.Content>
              {currentStep === 1 &&
                <Tab.Pane eventKey="1">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Account Settings</div>
                    <div className='tab-body'>
                      <p className='subtitle-block'>ACCOUNT TYPE</p>
                      <p><strong>Manager</strong> is able to create their own projects and edit or delete the projects assigned to them.</p>
                      <p><strong>Client</strong> is able to view the projects they have access to but can't edit or delete them.</p>
                      <div className='account-settings'>
                        {roleLoading ? <div className="google-loading"><Spinner animation="border" size='sm' variant="secondary" /></div> : <>
                          <ul>
                            {isArrayValid(roleData)?.map((ele, i) => {
                              return (
                                <li
                                  className={`list-btn ${selectedBtn === i ? "active" : ""}`}
                                  key={i}
                                  onClick={() => {
                                    setSelectedBtn(i);
                                  }}
                                >
                                  <button className='role-btn' onClick={() => setSelectDesignation(ele?.name)}>{ele?.name?.replaceAll('_', ' ')}</button>
                                </li>
                              );
                            })}
                          </ul>
                        </>}
                      </div>
                      {designationError && <small className="text-danger">{designationError}</small>}
                      <hr className="separator-line"></hr>
                      <p className='subtitle-block mb-4'>PERSONAL INFORMATION</p>
                      <div className="add-features-form row g-3">
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">First name:</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter first Name"
                            value={addUser?.first_name ?? ''}
                            onChange={handleChangeFields}
                            name="first_name"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.first_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">Last name:</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter last Name"
                            value={addUser?.last_name ?? ''}
                            onChange={handleChangeFields}
                            name="last_name"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.last_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">Email:</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={addUser?.email ?? ''}
                            onChange={handleChangeFields}
                            name="email"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.email}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">Password:</label>
                          <div className='password-input'>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter password"
                              value={addPassword}
                              onChange={(e) => setAddPassword(e.target.value)}
                              name="password"
                            />
                            <span onClick={handleGeneratePassword}>Generate</span>
                          </div>
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.password}</small>}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 2 &&
                <Tab.Pane eventKey="2">
                  <div className='tab-content-block'>
                    <div className='tab-title'>User Permissions</div>
                    <div className='tab-body'>
                      <div className='row'>
                        {isArrayValid(permissionData)?.map((ele, index) => {
                          return (
                            <>
                              <div className={`permission-item ${index == 0 ? 'col-12' : 'col-md-6'}`} key={index}>
                                <p className='subtitle-block mb-3'>{ele?.accessName?.replaceAll('_', ' ')}</p>
                                {isArrayValid(ele?.accessData)?.map((item, i) => (
                                  <div className="checkbox checkbox-primary" key={i}>
                                    <input
                                      type="checkbox"
                                      name={item?.name}
                                      id={`per_${i}${index}`}
                                      className="form-check-input"
                                      onChange={() => handlePermissionChange(item)}
                                      checked={selectPermissions?.includes(item?.name)}
                                    />
                                    <label htmlFor={`per_${i}${index}`}>{item?.display_name}</label>
                                  </div>
                                ))}
                              </div>
                            </>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Tab.Pane>

              }
              {currentStep === 3 &&
                <Tab.Pane eventKey="3">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Access to projects</div>
                    <div className='tab-body'>
                      <div className='projects-settings'>
                        <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                      </div>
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
              }
              {currentStep === 4 &&
                <Tab.Pane eventKey="4">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Mail Notifications</div>
                    <div className='tab-body'>
                      <div className="form-check form-switch custom-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id="notifications"
                          name='mail_notification'
                          checked={checkNotification ?? addUser?.mail_notification == true ? 1 : 0}
                          onChange={(e) => setCheckNotification(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="notifications">Allow the user to manage notifications </label>
                      </div>
                      <div className='checkbox-list'>
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="daily_key_ranking"
                            id="daily_key_ranking"
                            className="form-check-input"
                            checked={mailNotification?.daily_key_ranking == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="daily_key_ranking">Daily Keyword Ranking</label>
                        </div>
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="google_ads_daily_report"
                            id="google_ads_daily_report"
                            className="form-check-input"
                            checked={mailNotification?.google_ads_daily_report == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="google_ads_daily_report">Google Ads Daily Notifications</label>
                        </div>
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="seo_audi_report"
                            id="seo_audi_report"
                            className="form-check-input"
                            checked={mailNotification?.seo_audi_report == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="seo_audi_report">On Page Audit Notifications</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              }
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
                  <div className='previous-btn'>
                    <button className='btn btn-secondary btn-sm min-100' onClick={handleCancel}>Cancel</button>
                    {currentStep !== 1 && <button onClick={handlePrevious} className='btn btn-secondary btn-sm min-100'>Previous</button>}
                  </div>
                  {currentStep < 4 && <button className='btn btn-primary btn-sm min-100' onClick={handleNext}>Next</button>}
                  {currentStep === 4 && <button className='btn btn-primary btn-sm min-100' type="submit" disabled={isProcessing}>
                    Apply {isProcessing && <Spinner size='sm' className="ms-2" />}
                  </button>}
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
