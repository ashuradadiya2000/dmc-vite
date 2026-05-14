import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { Col, Form, Modal, Nav, OverlayTrigger, Row, Spinner, Tab, Tooltip } from 'react-bootstrap';
import { getAllProjectList } from '../../../services/projects';
import { emailRegex, errorToast, generateRandomPassword } from '../../../helper';
import ProjectTable from './project-table';
import AddProjectList from './AddProject-List';
import { AddSubUsers } from '../../../services/blog-sub-user';
import copy from 'copy-to-clipboard';
import PhoneInputBox from '../../../components/phone-number';

const AddBlogUser = ({ fetchBlogUserList, setShow }) => {
  const [projects, setProjects] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [addPassword, setAddPassword] = useState(null);
  const [projectLoading, setProjectLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [contact, setContact] = useState({});
  const [addUser, setAddUser] = useState({
    first_name: null,
    last_name: null,
    email: null,
    password: null,
    password_confirmation: null,
    phone: null,
    project_ids: null,
    user_type: 'new_user',
    errors: null,
  });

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
    getAllProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProjectClose = () => {
    setSelectedProjects([]);
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }

  const handleNext = () => {
    const errors = validateCurrentStep(addUser);
    if (Object.keys(errors).length === 0) {
      setCurrentStep(prevStep => prevStep + 1);
    } else {
      setAddUser(prevAddUser => ({ ...prevAddUser, errors: errors }));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prevStep => prevStep - 1);
  };

  const validateCurrentStep = (userData) => {
    const errors = {};
    switch (currentStep) {
      case 1:
        if (!userData?.first_name && addUser?.user_type === 'new_user') {
          errors.first_name = 'Please fill in the first name.';
        }
        if (!userData?.last_name && addUser?.user_type === 'new_user') {
          errors.last_name = 'Please fill in the last name.';
        }
        if (!userData.email) {
          errors.email = 'Please fill in the email.';
        } else if (!emailRegex.test(userData.email)) {
          errors.email = 'Please enter a valid email address.';
        }
        if (addUser?.user_type === 'new_user') {
          if (!addPassword) {
            errors.password = 'Please fill in the password.';
          } else if (addPassword.length < 6) {
            errors.password = 'Minimum 6 characters required.';
          } else if (addPassword.length > 16) {
            errors.password = 'Maximum 16 characters allowed.';
          }
        }
        if (addPassword !== userData?.password_confirmation && addUser?.user_type === 'new_user') {
          errors.password_confirmation = 'confirmation password does not match.';
        }
        if (!userData?.password_confirmation && addUser?.user_type === 'new_user') {
          errors.password_confirmation = 'Please fill in the password.';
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

  const handleAddUser = async (e) => {
    try {
      const errors = {};
      if (!projectsItem || projectsItem?.length == 0) {
        errors.project_ids = 'Please select your project!';
        toast.error('Please select your project!');
      } else {
        setIsProcessing(true);
        const projectsArr = [];
        for (const item of projectsItem) {
          const newObj = item?.id;
          projectsArr.push(newObj);
        }
        const phoneWithoutCode = contact?.phone && contact?.phone?.replace(/^\+\d+\s/, '');
        const phoneValue = phoneWithoutCode?.replace(/\D/g, "");
        const payload = {
          first_name: addUser?.first_name,
          last_name: addUser?.last_name,
          email: addUser?.email,
          password: addPassword,
          password_confirmation: addUser?.password_confirmation,
          project_ids: projectsArr ?? [],
          phone: phoneValue ?? null,
          phone_code: contact?.phone_code ?? null,
          user_type: addUser?.user_type === 'new_user' ? 1 : 0,
        }
        var { data, status } = await AddSubUsers(payload);
        if (status === 200) {
          await fetchBlogUserList();
          toast.success(data?.message);
          setShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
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
    setAddUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
    }));
  };

  const handleGeneratePassword = () => {
    const newPassword = generateRandomPassword();
    setAddPassword(newPassword);
  };

  const handleCancel = () => {
    setSelectedProjects([]);
    setAddPassword('');
    setAddUser({});
    setShow(false);
  };
  const handleTabChange = (eventKey) => {
    setCurrentStep(parseInt(eventKey));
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
                      <p className='subtitle-block mb-3'>User Types</p>
                      <div className="switch-btn-groups">
                        <div className='row'>
                          <div className='col-4'>
                            <Form.Check
                              type="radio"
                              id="new-user"
                              label="New user"
                              name="user_type"
                              value='new_user'
                              checked={addUser?.user_type === 'new_user'}
                              onChange={handleChangeFields}
                            />
                          </div>
                          <div className='col-4'>
                            <Form.Check
                              type="radio"
                              id="exist-user"
                              label="Exist user"
                              name="user_type"
                              value='exist_user'
                              checked={addUser?.user_type === 'exist_user'}
                              onChange={handleChangeFields}
                            />
                          </div>
                        </div>
                      </div>
                      <hr className="separator-line"></hr>
                      <p className='subtitle-block mb-4'>PERSONAL INFORMATION</p>
                      <div className="add-features-form row g-3">
                        {addUser?.user_type === 'new_user' && <>
                          <div className="form-group col-md-6 col-xl-6">
                            <label className="form-label">First name <span className="text-danger">*</span></label>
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
                          <div className="form-group col-md-6 col-xl-6">
                            <label className="form-label">Last name <span className="text-danger">*</span></label>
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
                        </>}
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Email <span className="text-danger">*</span></label>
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
                        {addUser?.user_type === 'new_user' && <>
                          <div className="form-group col-md-6 col-xl-6">
                            <label className="form-label">Phone Number </label>
                            <div className='input-group'>
                              <PhoneInputBox
                                value={contact?.phone ?? ''}
                                onChange={(value, data, event, formattedValue) => {
                                  setContact({
                                    phone_code: data?.dialCode,
                                    phone: formattedValue
                                  })
                                }}
                              />
                            </div>
                            {/* {addUser?.errors && <small className="text-danger">{addUser?.errors?.phone}</small>} */}
                          </div>
                          <div className="form-group col-md-6 col-xl-6">
                            <label className="form-label">Password <span className="text-danger">*</span></label>
                            <div className='password-input blog-user-password'>
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Enter password"
                                value={addPassword}
                                onChange={(e) => setAddPassword(e.target.value)}
                                name="password"
                                ref={textRef}
                              />
                              <span onClick={handleGeneratePassword}>Generate</span>
                              <OverlayTrigger overlay={<Tooltip className="copy-tooltip">{copyMessage ? copyMessage : 'Copy to Clipboard'}</Tooltip>} >
                                <div onClick={copyToClipboard} className='copy-btn'><i className="ri-file-copy-line"></i></div>
                              </OverlayTrigger>
                            </div>
                            {addUser?.errors && <small className="text-danger">{addUser?.errors?.password}</small>}
                          </div>
                          <div className="form-group col-md-6 col-xl-6">
                            <label className="form-label">Confirmation Password <span className="text-danger">*</span></label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter confirmation password"
                              value={addUser?.password_confirmation}
                              onChange={handleChangeFields}
                              name="password_confirmation"
                            />
                            {addUser?.errors && <small className="text-danger">{addUser?.errors?.password_confirmation}</small>}
                          </div>
                        </>}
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
                  {currentStep === 2 && <button className='btn btn-primary btn-sm min-100' type="submit" onClick={handleAddUser} disabled={isProcessing}>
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
            <AddProjectList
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

export default AddBlogUser;
