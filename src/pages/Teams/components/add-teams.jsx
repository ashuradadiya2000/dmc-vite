import React, { useEffect, useState } from 'react'
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { ProjectSubUser } from '../../../services/common';
import { errorToast, ImageFileUpload, isArrayValid } from '../../../helper';
import { useSelector } from 'react-redux';
import ProjectTable from '../../UserManagements/components/project-table';
import AddProjectModal from '../../UserManagements/components/AddProject-Modal';
import AssignUserProject from '../../KeywordRanking/Competitor/AssignUserProject';
import TeamsManagementTable from './teams-table';
import { AddTeamsList, GetTeamsServices } from '../../../services/teams';
import SelectOrCreateServices from './select-or-create-service';

const AddTeamsModal = ({ setAddModalShow, FetchTeamsList }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [userLoading, setUserLoading] = useState(false);
  const [userList, setUserList] = useState([]);
  const [allTeamData, setAllTeamData] = useState([]);
  const { userPermissions } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const [step, setStep] = useState(0);
  const steps = ['Basic Info', 'Team Setup', 'Project Setup'];
  const [projectShow, setProjectShow] = useState(false);
  const [projectsItem, setProjectsItem] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [teamShow, setTeamShow] = useState(false);
  const [teamsItem, setTeamsItem] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [selectServices, setSelectServices] = useState('');
  const [loadingServices, setLoadingServices] = useState(false);

  const handleTeamClose = () => {
    setTeamShow(false);
  }
  const handleTeamShow = () => {
    setTeamShow(true);
  }

  const handleProjectClose = () => {
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }

  useEffect(() => {
    fetchTeamsServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTeamsServices = async () => {
    try {
      setLoadingServices(true);
      const { data, status } = await GetTeamsServices();
      if (status === 200) {
        const dataList = isArrayValid(data?.data)?.map(option => ({
          value: option?.toLowerCase(),
          label: option?.replaceAll("_", " ")
        }));
        setServicesList(dataList);
      }
      setLoadingServices(false);
    } catch (error) {
      setLoadingServices(false);
      errorToast(error);
    }
  };

  const stepValidationSchema = [
    Yup.object().shape({
      name: Yup.string().required("Please enter your name."),
      service: Yup.string().required("Please select your service.")
    }),
    Yup.object().shape({
      team_members: Yup.array().min(1, "At least one team member is required").required("Team members are required")
    }),
    Yup.object().shape({
      team_projects: Yup.array().min(1, "At least one project is required").required("Projects are required")
    })
  ];

  const formik = useFormik({
    initialValues: {
      name: "",
      service: "",
      team_members: [],
      team_projects: [],
    },
    validationSchema: stepValidationSchema[step],
    onSubmit: async (formData) => {
      const fullSchema = Yup.object({
        name: Yup.string().trim().required("Please enter your name."),
        service: Yup.string().trim().required("Please select your service."),
        team_members: Yup.array().min(1, "Please select at least one team member."),
        team_projects: Yup.array().min(1, "Please select at least one project."),
      });

      try {
        // ✅ Validate entire form
        await fullSchema.validate(formData, { abortEarly: false });
      } catch (validationErrors) {
        const formattedErrors = {};
        let firstInvalidField = null;

        validationErrors.inner.forEach(err => {
          formattedErrors[err.path] = err.message;
          if (!firstInvalidField) firstInvalidField = err.path;
          formik.setFieldTouched(err.path, true, false);
        });

        formik.setErrors(formattedErrors);
        if (['name', 'service'].includes(firstInvalidField)) {
          setStep(0);
        } else if (['team_members'].includes(firstInvalidField)) {
          setStep(1);
        } else if (['team_projects'].includes(firstInvalidField)) {
          setStep(2);
        }
        return;
      }
      try {
        setIsProcessing(true);
        const apiData = new FormData();
        apiData.append("name", formData?.name);
        apiData.append("service", formData?.service);
        formData?.team_members?.forEach((member, index) => {
          apiData.append(`team_members[${index}]`, member);
        });
        formData?.team_projects?.forEach((project, index) => {
          apiData.append(`team_projects[${index}]`, project);
        });
        if (formData?.team_profile && formData?.team_profile?.length > 0) {
          apiData.append("team_profile", formData?.team_profile[0]);
        }
        const { data, status } = await AddTeamsList(apiData);
        if (status === 200) {
          toast.success(data?.message);
          await FetchTeamsList();
          formik.handleReset();
          setAddModalShow(false);
          setStep(0);
        }
      } catch (error) {
        errorToast(error);
      } finally {
        setIsProcessing(false);
      }
    }
  });

  const nextStep = async () => {
    const valid = await formik.validateForm();
    const stepFields = Object.keys(stepValidationSchema[step].fields);

    const hasError = stepFields.some(field => !!valid[field]);
    formik.setTouched(stepFields.reduce((acc, field) => ({ ...acc, [field]: true }), {}));

    if (!hasError) setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const { values, handleChange, errors, touched, setFieldValue, handleSubmit } = formik;

  useEffect(() => {
    if (userPermissions?.includes('team_and_users') && userInfo?.id) {
      getSubUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo])

  const getSubUser = async () => {
    try {
      if (userInfo?.id) {
        setUserLoading(true);
        const { data, status } = await ProjectSubUser(userInfo?.id);
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map(item => ({
            full_name: `${item?.first_name} ${item?.last_name}`,
            role: item?.roles[0]?.name === 'sub_assign_user' ? 'admin' : item?.roles[0]?.name,
            user_id: item?.id,
            ...item
          })) || [];
          setUserList(arrList);
          setAllTeamData(arrList);
        }
        setUserLoading(false);
      }
    } catch (error) {
      setUserLoading(false);
      errorToast(error);
    }
  };

  const handleCancel = () => {
    setAddModalShow(false);
  };

  const handleAddProject = () => {
    setProjectShow(false);
    setProjectsItem(selectedProjects);
    const selectedIds = selectedProjects?.map(project_id => project_id?.id);
    setFieldValue('team_projects', selectedIds);
  };

  useEffect(() => {
    if (selectedProjects?.length === 0) {
      setFieldValue('team_projects', []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProjects])

  const handleAddTeam = () => {
    setTeamShow(false);
    setTeamsItem(selectedTeams);
    const selectedIds = selectedTeams?.map(project_id => project_id?.id);
    setFieldValue('team_members', selectedIds);
  };

  useEffect(() => {
    if (selectedTeams?.length === 0) {
      setFieldValue('team_members', []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTeams])

  useEffect(() => {
    if (selectServices) {
      setFieldValue('service', selectServices?.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectServices])

  return (
    <>
      <Tab.Container defaultActiveKey="0" activeKey={step} onSelect={(key) => setStep(parseInt(key))}>
        <Row className='mb-5'>
          <Col lg={4} xl={3}>
            <Nav variant="pills" className="flex-lg-column tab-siderbar">
              <Nav.Item>
                <Nav.Link eventKey="0"><span>Account Settings</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="1"><span>Team Members</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="2"><span>Access to projects</span></Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          <Col lg={8} xl={9}>
            <Tab.Content>
              {step === 0 && (
                <Tab.Pane eventKey="0">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Account Settings</div>
                    <div className='tab-body'>
                      <div className='row g-3'>
                        <div className='col-lg-6'>
                          <div className='form-group'>
                            <label className="form-label">Name <span className="text-danger">*</span></label>
                            <input
                              className="form-control"
                              type="text"
                              placeholder="Enter name"
                              name="name"
                              value={values?.name ?? ''}
                              onChange={handleChange}
                            />
                            {errors?.name && touched?.name && (
                              <small className="text-danger">{errors?.name}</small>
                            )}
                          </div>
                        </div>
                        <div className='col-lg-6'>
                          <div className='form-group'>
                            <label className="form-label">Service <span className="text-danger">*</span></label>
                            <SelectOrCreateServices
                              servicesList={servicesList}
                              setServicesList={setServicesList}
                              setSelectServices={setSelectServices}
                              selectServices={selectServices}
                              loading={loadingServices}
                            />
                            {errors?.service && touched?.service && (
                              <small className="text-danger">{errors?.service}</small>
                            )}
                          </div>
                        </div>
                        <div className='col-lg-6'>
                          <div className='form-group'>
                            <label className="form-label d-block">Team Profile</label>
                            <ImageFileUpload
                              file={values?.team_profile}
                              setFile={(files) => setFieldValue("team_profile", files)}
                              inputId="team-logo"
                              onRemove={() => setFieldValue("team_profile", null)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              )}
              {step === 1 && (
                <Tab.Pane eventKey="1">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Team Members</div>
                    <div className='tab-body'>
                      <div className='projects-settings'>
                        <p className='subtitle-block mb-sm-0'>TEAM MEMBERS THE ACCOUNT HAS ACCESS TO</p>
                        <button className='btn btn-primary btn-sm' onClick={handleTeamShow}><i className="ri-add-line me-1 font-size-16"></i>Add Team Members</button>
                      </div>
                      {teamsItem?.length > 0 &&
                        <TeamsManagementTable
                          teamsItem={teamsItem}
                          setTeamsItem={setTeamsItem}
                          setSelectedTeams={setSelectedTeams}
                          selectedTeams={selectedTeams}
                        />
                      }
                      {errors?.team_members && touched?.team_members && (
                        <small className="text-danger">{errors?.team_members}</small>
                      )}
                    </div>
                  </div>
                </Tab.Pane>
              )}
              {step === 2 && (
                <Tab.Pane eventKey="2">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Access to projects</div>
                    <div className='tab-body'>
                      <div className='projects-settings'>
                        <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                      </div>
                      {projectsItem?.length > 0 &&
                        <ProjectTable
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                        />
                      }
                      {errors?.team_projects && touched?.team_projects && (
                        <small className="text-danger">{errors?.team_projects}</small>
                      )}
                    </div>
                  </div>
                </Tab.Pane>
              )}
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container >
      <div className='user-modal-footer'>
        <Row>
          <Col className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
            <Row>
              <Col lg={4} xl={3}></Col>
              <Col lg={8} xl={9}>
                <div className='card-footer user-management-flow'>
                  <div className='previous-btn'>
                    <button className='btn btn-secondary btn-sm min-100' onClick={handleCancel}>Cancel</button>
                    {step > 0 && (
                      <button type="button" className="btn btn-secondary btn-sm min-100" onClick={prevStep}>
                        Back
                      </button>
                    )}
                  </div>
                  {step < steps?.length - 1 ? (
                    <button type="button" className="btn btn-primary btn-sm min-100" onClick={nextStep}>
                      Next
                    </button>
                  ) : (
                    <button className='btn btn-success btn-sm min-100' disabled={isProcessing} type="submit" onClick={handleSubmit}>
                      Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
                    </button>
                  )}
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
              projects={projectDataList}
              setSelectedProjects={setSelectedProjects}
              selectedProjects={selectedProjects}
              projectLoading={false}
            />
          </div>
          <div className='modal-footer'>
            <button className='btn btn-secondary btn-sm min-100' onClick={handleProjectClose}>Cancel</button>
            <button className='btn btn-primary btn-sm min-100' onClick={handleAddProject}>Apply</button>
          </div>
        </>
      </Modal>

      <Modal backdropClassName="backdrop-overly" className="add-team-modal" size={'lg'} show={teamShow} onHide={handleTeamClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Team Members {selectedTeams?.length > 0 && `(${selectedTeams?.length} selected)`}</h5>
            <button type="button" className="btn-close" onClick={handleTeamClose}></button>
          </div>
          <div className='modal-body'>
            <AssignUserProject
              subUserList={userList}
              setSubUserList={setUserList}
              allTeamData={allTeamData}
              selectSubUser={selectedTeams}
              setSelectSubUser={setSelectedTeams}
              userLoading={userLoading}
            />
          </div>
          <div className='modal-footer'>
            <button className='btn btn-secondary btn-sm min-100' onClick={handleTeamClose}>Cancel</button>
            <button className='btn btn-primary btn-sm min-100' onClick={handleAddTeam}>Apply</button>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddTeamsModal
