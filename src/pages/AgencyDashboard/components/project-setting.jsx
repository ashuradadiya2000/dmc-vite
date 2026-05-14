import { useEffect, useState } from 'react'
import { Col, Modal, Nav, Row, Spinner, Tab } from 'react-bootstrap'
import DatePicker from 'react-multi-date-picker';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { emailRegex, errorToast, getFaviconUrl, isArrayValid, isValidHttpUrl, navigateApiCall } from '../../../helper';
import ProjectUsers from './users';
import ProjectBudget from './budget';
import ProjectLabels from './labels';
import ProjectAttachment from './attachment';
import ProjectChecklist from './checklist';
import moment from 'moment';
import DeleteProjectModal from '../../All-Projects/DeleteModal';
import PhoneInputBox from '../../../components/phone-number';
import PausedModal from './paused-modal';
import UserComments from './comments';
import { toast } from 'react-toastify';
import { GetClientProfile, UpdateClient, UpdateProjectTitle } from '../../../services/agency-dashboard';
import { deleteProject } from '../../../services/projects';
import ToolTipCustom from '../../../components/tooltip';

const ProjectSettingModal = ({ updateItem, handleClose, setProjectUpdate, labelItem, fetchProject, show, agency_dashboard, setStatusUpdate = () => { } }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('');
  const [clientProfileItem, setClientProfileItem] = useState('');
  const [date, setDate] = useState(null);
  const [contact, setContact] = useState({});
  const [selectDuration, setSelectDuration] = useState('months');
  const [loading, setLoading] = useState(false);
  const [titleLoading, setTitleLoading] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectUrlInput, setProjectUrlInput] = useState(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectTitleShow, setProjectTitleShow] = useState(false);
  const [projectLoading, setProjectLoading] = useState(false);
  const [urlEmpty, setUrlEmpty] = useState(false);
  const { role } = useSelector((state) => state?.user);

  useEffect(() => {
    if (labelItem && agency_dashboard) {
      setActiveTab('labels')
    } else {
      setActiveTab('overview')
    }
  }, [updateItem?.id, labelItem]);

  const handleShowDeleteModal = () => {
    setShowProjectModal(true);
    if (agency_dashboard) {
      setProjectUpdate(false);
    }
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setProjectUrlInput(null);
  }

  const navItems = [
    { eventKey: "overview", icon: "overview.png", label: "Project Overview" },
    { eventKey: "users", icon: "users.png", label: "Users" },
    { eventKey: "budget", icon: "budget.png", label: "Services and Billing" },
    // { eventKey: "billing", icon: "budget.png", label: "Billing" },
    { eventKey: "labels", icon: "labels.png", label: "Labels" },
    { eventKey: "checklist", icon: "checklist.png", label: "Checklist" },
    { eventKey: "attachment", icon: "attach-file.png", label: "Attachment" },
    // { eventKey: "notes", icon: "attach-file.png", label: "Notes" },
  ];

  useEffect(() => {
    if (updateItem?.id === null || updateItem?.id === '' || updateItem?.id === undefined) return;
    if (show) {
      fetchClientProfile();
      setProjectTitleShow(false);
      setProjectTitle("");
    }
  }, [updateItem?.id, show]);

  const fetchClientProfile = async () => {
    setClientProfileItem("");
    try {
      setProjectLoading(true);
      const { data, status } = await GetClientProfile(updateItem?.id);
      if (status === 200) {
        setClientProfileItem(data?.data);
        if (data?.data?.url) {
          setUrlEmpty(true);
        } else {
          setUrlEmpty(false);
        }
        if (data?.data?.client_number) {
          setContact({
            client_number: data?.data?.client_number,
          })
        }
        if (data?.data?.contract_duration) {
          const currentDuration = data?.data?.contract_duration.split(" ")[1] || "";
          setSelectDuration(currentDuration)
        }
        if (data?.data?.start_date) {
          const formattedDate = moment(data?.data?.start_date).format("YYYY-MM-DD");
          setDate(formattedDate);
        }
      }
      setProjectLoading(false);
    } catch (error) {
      setProjectLoading(false);

      errorToast(error);
    }
  };

  const handleDateTimeChange = (value) => {
    setDate(value);
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setClientProfileItem((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (e) => {
    setSelectDuration(e.target.value)
  };

  const handleSubmit = async () => {
    try {
      let error = {};
      if (clientProfileItem?.url) {
        if (!isValidHttpUrl(clientProfileItem?.url)) {
          error.url = 'Please enter a valid domain (e.g., https://example.com)';
        }
      }
      if (clientProfileItem?.client_email) {
        if (!emailRegex.test(clientProfileItem?.client_email)) {
          error.client_email = 'Please enter a valid email address.';
        }
      }
      setClientProfileItem({ ...clientProfileItem, errors: error });
      setLoading(true);
      if (Object.keys(error)?.length == 0) {
        if (role === "client") {
          const formData = new FormData();
          formData.append("title", clientProfileItem?.title || "");
          formData.append("url", clientProfileItem?.url || "");
          const { data, status } = await UpdateProjectTitle(clientProfileItem?.id, formData);

          if (status === 200) {
            toast.success(data?.message);
            handleClose();
            if (agency_dashboard) {
              await fetchProject();
            }
            setUrlEmpty(false);
          }
        } else {
          const currentDuration = clientProfileItem?.contract_duration?.split(" ")[0] || "";
          const formData = new FormData();
          formData.append("client_name", clientProfileItem?.client_name || "");
          formData.append("url", clientProfileItem?.url || "");
          formData.append("client_email", clientProfileItem?.client_email || "");
          formData.append("client_number", contact?.client_number?.trim() || "");
          formData.append("start_date", date ? moment(date).format("YYYY-MM-DD") : "");
          if (currentDuration) {
            formData.append("contract_duration", currentDuration + " " + (selectDuration || ""));
          }
          formData.append("sales_person", clientProfileItem?.sales_person || "");
          formData.append("client_desc", clientProfileItem?.client_desc || "");
          const { data, status } = await UpdateClient(clientProfileItem?.id, formData);
          if (status === 200) {
            toast.success(data?.message);
            handleClose();
            if (agency_dashboard) {
              setProjectUpdate(true);
            }
            setUrlEmpty(false);
          }
        }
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
      const { data, status } = await deleteProject(updateItem?.id);
      if (status === 200) {
        toast.success(data?.message);
        setShowProjectModal(false);
        handleClose();
        if (agency_dashboard) {
          setProjectUpdate(true);
        }
        ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
        navigate('/projects-dashboard' + `?checkproject=1`)
        setTimeout(() => {
          navigateApiCall(navigate, { checkprojecttable: 1, checkcardApi: 1, checkagoverview: 1 });
        }, 100);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  };

  const handleEditClick = () => {
    setProjectTitleShow(true);
    setProjectTitle(clientProfileItem?.title);
  };

  const handleKeyEditDown = (e) => {
    if (e.key === 'Enter') {
      handleProjectTitleUpdate();
    }
  };

  const handleProjectTitleUpdate = async () => {
    try {
      setTitleLoading(true);
      const formData = new FormData();
      formData.append('title', projectTitle ?? '');
      var { data, status } = await UpdateProjectTitle(clientProfileItem?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        if (agency_dashboard) {
          await fetchProject();
        }
        setClientProfileItem((prev) => ({
          ...prev,
          title: data?.data?.data,
        }));
        setProjectTitleShow(false);
      }
      setTitleLoading(false);
    } catch (error) {

      setTitleLoading(false);
      errorToast(error);
    }
  };

  const handleNoEdit = () => {
    setProjectTitleShow(false);
  };

  const handleKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = clientProfileItem?.url;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setClientProfileItem((prev) => ({
          ...prev,
          url: '',
        }));
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setClientProfileItem((prev) => ({
          ...prev,
          url: updatedValue,
        }));
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setClientProfileItem((prev) => ({
          ...prev,
          url: updatedValue,
        }));
      }
    }
  };

  const handleInputChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setClientProfileItem((prev) => ({
        ...prev,
        url: '',
      }));
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setClientProfileItem((prev) => ({
      ...prev,
      url: value,
    }));
  };

  const [pausedModal, setPausedModal] = useState(false);

  const handlePausedModalClose = () => {
    setPausedModal(false);
  }
  const handlePausedModalShow = () => {
    setPausedModal(true);
  }
  return (
    <>
      <Modal
        // scrollable={true}
        backdropClassName="backdrop-overly"
        className={`agency-setup-project add-user-modal ${role === "client" ? 'client-setup-project' : ''}`}
        // size={role === "client" ? 'md' : 'xl'}
        fullscreen={true}
        show={show}
        onHide={handleClose}
        centered
        keyboard={false}
        backdrop="static"
      >
        <>
          <div className="modal-body">
            <div className='modal-title'>
              <h4>{role === "client" ? 'Update Project' : 'Client Profile'}</h4>
              <div className='close-icon' onClick={handleClose}>
                <button type="button" className="btn-close"></button>
                <span>ESC</span>
              </div>
            </div>
            <Tab.Container activeKey={activeTab} onSelect={(key) => { setActiveTab(key); setStatusUpdate(false); }}>
              <Row>
                {role !== "client" &&
                  <Col lg={3} xxl={2}>
                    <Nav variant="pills" className="flex-lg-column tab-siderbar">
                      {isArrayValid(navItems)?.map((item, index) => (
                        <Nav.Item key={index}>
                          <Nav.Link eventKey={item.eventKey}>
                            <img src={require(`../../../assets/images/agency-icons/${item.icon}`)} alt={item?.label} />
                            <span>{item?.label}</span>
                          </Nav.Link>
                        </Nav.Item>
                      ))}
                    </Nav>
                  </Col>}
                <div className={role === "client" ? 'col-md-6 col-xxl-5 mx-auto' : 'col-lg-9 col-xxl-10'}>
                  <Tab.Content>
                    {activeTab !== 'overview' && <div className="project-name mb-3">
                      <div className='project-logo'>
                        <img src={getFaviconUrl(clientProfileItem?.url)} alt={clientProfileItem?.title} />
                      </div>
                      <div className='editable-title-block'>
                        <h6>{clientProfileItem?.title && clientProfileItem?.title}</h6>
                      </div>
                    </div>}
                    {activeTab === 'overview' &&
                      <Tab.Pane eventKey="overview">
                        <div className='tab-content-block'>
                          <div className='tab-title'>Project Overview</div>
                          <div className='tab-body'>
                            <div className='project-name-action'>
                              <div className="project-name">
                                {projectLoading ? <Spinner animation="grow" size="sm" variant="secondary" className='ms-4' /> : <>
                                  <div className='project-logo'>
                                    <img src={getFaviconUrl(clientProfileItem?.url)} alt={clientProfileItem?.title} />
                                  </div>
                                  <div className='editable-title-block'>
                                    {projectTitleShow ?
                                      <div className="rename-control-input">
                                        <input
                                          type="text"
                                          value={projectTitle ?? ''}
                                          onChange={(e) => setProjectTitle(e.target.value)}
                                          onKeyDown={handleKeyEditDown}
                                          autoFocus
                                          className="form-control title-input"
                                        />
                                        <div className="rename-control-wrapper">
                                          <button className="btn" disabled={titleLoading || clientProfileItem?.title === projectTitle} onClick={handleProjectTitleUpdate}>
                                            {titleLoading ? <Spinner size='sm' /> : <i className="ri-check-fill"></i>}
                                          </button>
                                          <button className="btn" onClick={handleNoEdit}>
                                            <i className="ri-close-line"></i>
                                          </button>
                                        </div>
                                      </div>
                                      :
                                      <>
                                        <h6>{clientProfileItem?.title && clientProfileItem?.title}</h6>
                                        <button className="p-1 text-primary edit-title-btn" onClick={handleEditClick}>
                                          <i className="ri-pencil-fill font-size-16"></i>
                                        </button>
                                      </>
                                    }
                                  </div>
                                </>}
                              </div>
                              <div className="action-btn">
                                {['admin', 'sub_admin', 'accounts'].includes(role) ?
                                  <button className='btn btn-sm btn-yellow' onClick={handlePausedModalShow}>
                                    <i className="ri-shut-down-line font-size-16"></i> {clientProfileItem?.is_active === 0 ? 'DeActive' : 'Active'}
                                  </button> :
                                  <ToolTipCustom className="url-tooltip custom-tooltip" values="You have no access. Please contact your admin."
                                    icons={<button className='btn btn-sm btn-yellow' style={{ cursor: "no-drop" }}>
                                      <i className="ri-shut-down-line font-size-16"></i> {clientProfileItem?.is_active === 0 ? 'DeActive' : 'Active'}
                                    </button>}
                                  />
                                }
                                <button className='btn btn-sm btn-danger' onClick={handleShowDeleteModal}>
                                  <i className="ri-delete-bin-5-fill font-size-16"></i>Delete
                                </button>
                              </div>
                            </div>
                            <div className='project-form flex-grow-1'>
                              <div className='row g-3'>
                                {role === "client" ? <div className="form-group col-md-12">
                                  <label className="form-label">Project Name</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter project name"
                                    value={clientProfileItem?.title ?? ''}
                                    onChange={handleChangeFields}
                                    name="title"
                                  />
                                  {clientProfileItem?.errors && (
                                    <small className="text-danger">{clientProfileItem?.errors?.title}</small>
                                  )}
                                </div> : <>
                                  <div className={`form-group ${role === "client" ? 'col-12' : 'col-md-6 col-xl-4'}`}>
                                    <label className="form-label">Client Name</label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      placeholder="Enter client name"
                                      value={clientProfileItem?.client_name ?? ''}
                                      onChange={handleChangeFields}
                                      name="client_name"
                                    />
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.client_name}</small>
                                    )}
                                  </div>
                                  <div className="form-group col-md-6 col-xl-4">
                                    <label className="form-label">Client Email Address</label>
                                    <input
                                      type="email"
                                      className="form-control"
                                      placeholder="Enter email"
                                      value={clientProfileItem?.client_email ?? ''}
                                      onChange={handleChangeFields}
                                      name="client_email"
                                    />
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.client_email}</small>
                                    )}
                                  </div>
                                </>}
                                <div className={`form-group ${role === "client" ? 'col-12' : 'col-md-6 col-xl-4'}`}>
                                  <label className="form-label">Website URL</label>
                                  {(urlEmpty && clientProfileItem?.url) ?
                                    <input
                                      type="url"
                                      className="form-control"
                                      placeholder="Enter Url"
                                      value={clientProfileItem?.url ?? ''}
                                      name="url"
                                      disabled={clientProfileItem?.url}
                                    /> : <>
                                      <input
                                        type="url"
                                        className="form-control"
                                        placeholder="Enter Url"
                                        value={clientProfileItem?.url ?? ''}
                                        name="url"
                                        onChange={handleInputChange}
                                        onKeyDown={handleKeyDown}
                                      />
                                      {clientProfileItem?.errors && (
                                        <small className="text-danger">{clientProfileItem?.errors?.url}</small>
                                      )}
                                    </>
                                  }
                                </div>
                                {role !== "client" && <>
                                  <div className="form-group col-md-6 col-xl-4">
                                    <label className="form-label">Client Number</label>
                                    <PhoneInputBox
                                      value={contact?.client_number}
                                      onChange={(value, data, event, formattedValue) => {
                                        setContact({
                                          phone_code: data?.dialCode,
                                          client_number: formattedValue
                                        })
                                      }}
                                    />
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.client_number}</small>
                                    )}
                                  </div>
                                  <div className="form-group col-md-6 col-xl-4">
                                    <label className="form-label">Start Date</label>
                                    <div className='daterangepicker-block coupon-datepicker'>
                                      <DatePicker
                                        highlightToday={false}
                                        // minDate={new Date(today.getFullYear(), today.getMonth(), today.getDate())}
                                        value={date}
                                        placeholder='Select date'
                                        onChange={handleDateTimeChange}
                                        format="YYYY-MM-DD"
                                      />
                                    </div>
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.start_date}</small>
                                    )}
                                  </div>
                                  <div className="form-group col-md-6 col-xl-4 contract-duration">
                                    <label className='form-label' htmlFor="contract-duration">Contract Duration</label>
                                    <div className="input-group">
                                      <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter Duration"
                                        name="contract_duration"
                                        value={clientProfileItem?.contract_duration?.split(" ")[0] ?? ''}
                                        onChange={handleChangeFields}
                                      />
                                      <select className="duration-select" value={selectDuration} onChange={handleSelectChange}>
                                        <option value="months">Months</option>
                                        <option value="years">Years</option>
                                      </select>
                                    </div>
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.contract_duration}</small>
                                    )}
                                  </div>
                                  <div className="form-group col-md-6 col-xl-4">
                                    <label className="form-label">Sales Person</label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      placeholder="Enter name"
                                      value={clientProfileItem?.sales_person ?? ''}
                                      onChange={handleChangeFields}
                                      name="sales_person"
                                    />
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.sales_person}</small>
                                    )}
                                  </div>
                                  <div className="form-group col-md-6 col-xl-8">
                                    <label className="form-label">Client Description</label>
                                    <textarea
                                      type="text"
                                      className="form-control textarea-input"
                                      placeholder="Description"
                                      value={clientProfileItem?.client_desc ?? ''}
                                      onChange={handleChangeFields}
                                      name="client_desc"
                                      rows="1"
                                    ></textarea>
                                    {clientProfileItem?.errors && (
                                      <small className="text-danger">{clientProfileItem?.errors?.client_desc}</small>
                                    )}
                                  </div>
                                </>}
                              </div>
                            </div>
                            <div className='action-btn text-end mt-3'>
                              <button className='btn-service min-100' onClick={handleSubmit} disabled={loading}>
                                Save {loading && <Spinner className="ms-2" size='sm' />}
                              </button>
                            </div>
                          </div>
                        </div>
                      </Tab.Pane>
                    }
                    {activeTab === 'users' &&
                      <Tab.Pane eventKey="users">
                        <ProjectUsers updateItem={updateItem} />
                      </Tab.Pane>
                    }
                    {activeTab === 'budget' &&
                      <Tab.Pane eventKey="budget">
                        <ProjectBudget
                          updateItem={updateItem}
                          setStatusUpdate={setStatusUpdate}
                        />
                      </Tab.Pane>
                    }
                    {activeTab === 'labels' &&
                      <Tab.Pane eventKey="labels">
                        <ProjectLabels updateItem={updateItem} />
                      </Tab.Pane>
                    }
                    {activeTab === 'checklist' &&
                      <Tab.Pane eventKey="checklist">
                        <ProjectChecklist updateItem={updateItem} />
                      </Tab.Pane>
                    }
                    {activeTab === 'attachment' &&
                      <Tab.Pane eventKey="attachment">
                        <ProjectAttachment updateItem={updateItem} />
                      </Tab.Pane>
                    }
                    {activeTab === 'notes' &&
                      <Tab.Pane eventKey="notes">
                        <UserComments updateItem={updateItem} />
                      </Tab.Pane>
                    }
                  </Tab.Content>
                </div>
              </Row>
            </Tab.Container>
          </div>
        </>
      </Modal >
      <DeleteProjectModal
        show={showProjectModal}
        onHide={handleCloseDeleteModal}
        handleDeleteProject={handleDeleteProject}
        deleteloading={deleteloading}
        setProjectUrlInput={setProjectUrlInput}
        projectUrlInput={projectUrlInput}
        projectUrl={clientProfileItem}
      />
      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="agency-overview-modal" size='lg' show={pausedModal} onHide={handlePausedModalClose} centered>
        <>
          <PausedModal item={clientProfileItem} handleClose={handlePausedModalClose} agency_dashboard={agency_dashboard} setProjectUpdate={setProjectUpdate} setClientProfileItem={setClientProfileItem} />
        </>
      </Modal>
    </>
  )
}

export default ProjectSettingModal