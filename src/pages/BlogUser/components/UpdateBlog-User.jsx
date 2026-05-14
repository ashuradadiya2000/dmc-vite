import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap';
import { getAllProjectList } from '../../../services/projects';
import { emailRegex, errorToast, getFaviconUrl, isArrayValid } from '../../../helper';
import ProjectTable from './project-table';
import { useSelector } from 'react-redux';
import { BlogSubUserDetails, UpdateSubUser } from '../../../services/blog-sub-user';
import PhoneInputBox from '../../../components/phone-number';

const UpdateBlogUser = ({ itemId, fetchBlogUserList, setUpdateShow }) => {
  const { token } = useSelector((state) => state?.user);
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [projectLoading, setProjectLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [searchValue, setSearchValue] = useState(null);
  const [contact, setContact] = useState({});
  const [updateUser, setUpdateUser] = useState({
    first_name: null,
    last_name: null,
    email: null,
    password: null,
    password_confirmation: null,
    phone: null,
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
      var { data, status } = await BlogSubUserDetails(itemId);
      if (status === 200) {
        setUpdateUser(data?.data);
        getAllProject();
        if (Array.isArray(data?.data?.project_assign_cms) && data?.data?.project_assign_cms?.length > 0) {
          setProjectsList(data?.data?.project_assign_cms);
        }
        if (data?.data?.phone && data?.data?.phone_code) {
          setContact({
            phone_code: data?.data?.phone_code,
            phone: data?.data?.phone
          })
        } else {
          setContact({
            phone_code: ipLocationInfo?.country_calling_code,
            phone: ipLocationInfo?.country_calling_code
          })
        }
      }
    } catch (error) {

    }
  };

  const getAllProject = async () => {
    try {
      setProjectLoading(true);
      const { data, status } = await getAllProjectList();
      if (status === 200) {
        setProjects(data?.data);
      }
      setProjectLoading(false);
    } catch (error) {
      setProjectLoading(false);
    }
  };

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
        if (!userData?.first_name) {
          errors.first_name = 'Please fill in the first name.';
        }
        if (!userData?.last_name) {
          errors.last_name = 'Please fill in the last name.';
        }
        if (!userData.email) {
          errors.email = 'Please fill in the email.';
        } else if (!emailRegex.test(userData.email)) {
          errors.email = 'Please enter a valid email address.';
        }
        // if (!contact?.phone) {
        //   errors.phone = 'Please fill in the phoneNumber.';
        // }
        break;
      case 2:
        if (!projectsItem || projectsItem?.length == 0) {
          errors.project_ids = 'Please select your project!';
          toast.error('Please select your project!');
        }
        break;
      default:
        break;
    }
    return errors;
  };
  const handleUpdateUser = async () => {
    try {
      const errors = {};
      if (!projectsItem || projectsItem?.length == 0) {
        errors.project_ids = 'Please select your project!';
        toast.error('Please select your project!');
      } else {
        setIsProcessing(true);
        const projectsArr = isArrayValid(projectsItem)?.map(item => ({ id: item?.itemId ?? null, project_id: item?.id }));
        const phoneWithoutCode = contact?.phone && contact?.phone?.replace(/^\+\d+\s/, '');
        const phoneValue = phoneWithoutCode?.replace(/\D/g, "");
        const payload = {
          first_name: updateUser?.first_name,
          last_name: updateUser?.last_name,
          email: updateUser?.email,
          phone: phoneValue ?? null,
          phone_code: contact?.phone_code ?? null,
          project_ids: projectsArr,
        }
        var { data, status } = await UpdateSubUser(itemId, payload);
        if (status === 200) {
          await fetchBlogUserList();
          toast.success(data?.message);
          setUpdateShow(false);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setUpdateUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
    }));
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
      <Tab.Container id="left-tabs-example" defaultActiveKey="1" activeKey={currentStep?.toString()} onSelect={handleTabChange}>
        <Row>
          <Col lg={4} xl={3}>
            <Nav variant="pills" className="flex-lg-column tab-siderbar">
              <Nav.Item>
                <Nav.Link eventKey="1"><span>Account Settings</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="2"><span>Access to projects</span></Nav.Link>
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
                      <p className='subtitle-block mb-4'>PERSONAL INFORMATION</p>
                      <div className="add-features-form row g-3">
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">First name <span className="text-danger">*</span></label>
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
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Last name <span className="text-danger">*</span></label>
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
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Email <span className="text-danger">*</span></label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={updateUser?.email ?? ''}
                            onChange={handleChangeFields}
                            name="email"
                            disabled
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.email}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Phone Number </label>
                          <div className='input-group'>
                            <PhoneInputBox
                              value={`${updateUser?.phone_code ?? ipLocationInfo?.country_calling_code}${updateUser?.phone ?? ''}`}
                              onChange={(value, data, event, formattedValue) => {
                                setContact({
                                  phone_code: data?.dialCode,
                                  phone: formattedValue
                                })
                              }}
                            />
                          </div>
                          {/* {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.phone}</small>} */}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 2 &&
                <Tab.Pane eventKey="2">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Access to projects</div>
                    <div className='tab-body'>
                      <div className='projects-settings'>
                        <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow} ><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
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
                  <div>
                    <button className='btn btn-secondary btn-sm min-100 me-2' onClick={handleCancel}>Cancel</button>
                    {currentStep !== 1 && <button onClick={handlePrevious} className='btn btn-secondary btn-sm min-100'>Previous</button>}
                  </div>
                  {currentStep < 2 && <button className='btn btn-primary btn-sm min-100' onClick={handleNext}>Next</button>}
                  {currentStep === 2 && <button className='btn btn-primary btn-sm min-100' type="button" onClick={handleUpdateUser} disabled={isProcessing}>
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

export default UpdateBlogUser;
