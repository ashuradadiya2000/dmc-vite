import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap';
import { getFaviconUrl, isArrayValid } from '../../../../helper';
import ProjectTable from './project-table';
import ProjectTableAdmin from './project-table-admin';
import { clientUserData, updatePermissions } from '../data';
import { projectArrayList } from '../../../components/Header/data';

const UpdateUserModalList = ({ setUpdateShow, roleData, roleLoading, userRole }) => {
  const [permissionData, setPermissionData] = useState([]);
  const [selectDesignation, setSelectDesignation] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectPermissions, setSelectPermissions] = useState([]);
  const [projectLoading, setProjectLoading] = useState(false);
  const [checkNotification, setCheckNotification] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [mailNotification, setMailNotification] = useState({
    daily_key_ranking: false,
    google_ads_daily_report: false,
    seo_audi_report: false,
  });
  const handleCancelstatic = () => {
    setUpdateShow(false); // Correctly reference the passed function
  };

  const [updateUser, setUpdateUser] = useState({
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
      seo_audi_report: null,
    },
    mail_notification: null,
    errors: null,
  });

  useEffect(() => {
    setUpdateUser(clientUserData);
    setCheckNotification(clientUserData?.mail_notification == 1 ? true : false);
    setMailNotification({
      daily_key_ranking: clientUserData?.user_notification?.daily_key_ranking == 1 ? true : false,
      google_ads_daily_report: clientUserData?.user_notification?.google_ads_daily_report == true ? 1 : 0,
      seo_audi_report: clientUserData?.user_notification?.seo_audi_report == true ? 1 : 0,
    })
    if (Array.isArray(clientUserData?.desiganation) && clientUserData?.desiganation?.length > 0) {
      setSelectDesignation(clientUserData?.desiganation[0]);
    }
    if (Array.isArray(clientUserData?.permissionList) && clientUserData?.permissionList?.length > 0) {
      setSelectPermissions(clientUserData?.permissionList);
    }
    if (Array.isArray(clientUserData?.project_assigns) && clientUserData?.project_assigns?.length > 0) {
      setProjectsList(clientUserData?.project_assigns);
    }
    const currentList = updatePermissions && Object.entries(updatePermissions)?.map(([accessName, values]) => {
      return {
        accessName,
        accessData: values
      };
    });
    setPermissionData(currentList);
    setProjects(projectArrayList)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientUserData]);

  useEffect(() => {
    const matchedProjects = projectsList?.map(item => {
      const project = projectArrayList?.find(project => project?.id == item?.project_id);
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
  }, [projectArrayList, projectsList]);

  const handleProjectClose = () => {
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }
  const handleNext = () => {
    const errors = validateCurrentStep(updateUser);
    if (Object.keys(errors).length === 0) {
      setCurrentStep(prevStep => prevStep + 1);
    } else {
      setUpdateUser(prevAddUser => ({ ...prevAddUser, errors: errors }));
    }
  };
  const handlePrevious = () => {
    setCurrentStep(prevStep => prevStep - 1);
  };
  const handleTabChange = (eventKey) => {
    setCurrentStep(parseInt(eventKey));
  };

  const validateCurrentStep = (userData) => {
    const errors = {};
    switch (currentStep) {
      case 1:
        if (userRole?.roles[0]?.name !== "admin" || userRole?.roles[0]?.name !== "sub_admin" || userRole?.roles[0]?.name !== "sub_assign_user") {
          if (!selectDesignation) {
            errors.designation = 'Please select your designation.';
          }
        }
        if (!userData.first_name) {
          errors.first_name = 'Please fill in the first name.';
        }
        if (!userData.last_name) {
          errors.last_name = 'Please fill in the last name.';
        }
        if (!userData.email) {
          errors.email = 'Please fill in the email.';
        }
        break;
      case 2:
        if (!selectPermissions || selectPermissions?.length == 0) {
          errors.permissions = 'Please select your permissions!';
          toast.error('Please select your permissions!');
        }
        break;
      case 3:
        if (userRole?.roles[0]?.name !== "admin" && userRole?.roles[0]?.name !== "sub_admin" && userRole?.roles[0]?.name !== "sub_assign_user") {
          if (!projectsItem || projectsItem?.length == 0) {
            errors.project_ids = 'Please select your project!';
            toast.error('Please select your project!');
          }
        }
        break;
      default:
        break;
    }
    return errors;
  };
  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setUpdateUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
    }));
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
  const handleCheckNotification = (e) => {
    const { name, checked } = e.target;
    setMailNotification(prevCheckboxes => ({
      ...prevCheckboxes,
      [name]: checked
    }));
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
                                  className={`list-btn ${userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user" ? "disabled" : ""} ${selectDesignation === ele?.name ? "active" : ""}`}
                                  key={i}
                                >
                                  <button className='role-btn' disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user"} onClick={() => { setSelectDesignation(ele?.name); }}>{ele?.name?.replaceAll('_', ' ')}</button>
                                </li>
                              );
                            })}
                          </ul>
                          {updateUser?.designation && <small className="text-danger">{updateUser?.errors?.designation}</small>}
                        </>}
                      </div>
                      <hr className="separator-line"></hr>
                      <p className='subtitle-block mb-4'>PERSONAL INFORMATION</p>
                      <div className="add-features-form row g-3">
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">First name:</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter first Name"
                            value={updateUser?.first_name ?? ''}
                            onChange={handleChangeFields}
                            name="first_name"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.first_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">Last name:</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter last Name"
                            value={updateUser?.last_name ?? ''}
                            onChange={handleChangeFields}
                            name="last_name"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.last_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-5">
                          <label className="form-label">Email:</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={updateUser?.email ?? ''}
                            onChange={handleChangeFields}
                            name="email"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.email}</small>}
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
                                {isArrayValid(ele?.accessData)?.map((item, i) => {
                                  return (
                                    <div className={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user" ? "checkbox checkbox-primary disabled" : "checkbox checkbox-primary"} key={i}>
                                      <input
                                        type="checkbox"
                                        name={item?.name}
                                        id={`per_${i}${index}`}
                                        className="form-check-input"
                                        onChange={() => handlePermissionChange(item)}
                                        checked={selectPermissions?.includes(item?.name)}
                                        disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user"}
                                      />
                                      <label htmlFor={`per_${i}${index}`}>{item?.display_name}</label>
                                    </div>
                                  )
                                })}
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
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow} disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user"}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                      </div>
                      {projectsItem &&
                        <ProjectTable
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                          userRole={userRole}
                        />
                      }
                      {userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user" ?
                        <ProjectTableAdmin
                          data={projectArrayList}
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                          userRole={userRole}
                        />
                        : ''}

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
                          checked={checkNotification ?? updateUser?.mail_notification == true ? 1 : 0}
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
                    <button className='btn btn-secondary btn-sm min-100' onClick={handleCancelstatic}>Cancel</button>
                    {currentStep !== 1 && <button onClick={handlePrevious} className='btn btn-secondary btn-sm min-100'>Previous</button>}
                  </div>
                  {currentStep < 4 && <button className='btn btn-primary btn-sm min-100' onClick={handleNext}>Next</button>}
                  {currentStep === 4 && <button className='btn btn-primary btn-sm min-100' type="button" disabled={isProcessing}>
                    Submit {isProcessing && <Spinner size='sm' className="ms-2" />}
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
                          <p>{item?.title}<span className="project-subtext">({item?.url})</span></p>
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
