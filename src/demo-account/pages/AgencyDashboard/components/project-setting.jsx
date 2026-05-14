import React, { useEffect, useState } from 'react'
import { Nav, Spinner, Tab } from 'react-bootstrap'
import DatePicker from 'react-multi-date-picker';
import { getFaviconUrl, isArrayValid } from '../../../../helper';
import ProjectUsers from './users/project-users';
import ProjectBudget from './budget/budget';
import ProjectLabels from './labels/labels';
import ProjectAttachment from './attachment/attachment';
import ProjecChecklist from './checklist/checklist';
import moment from 'moment';
import { ClientProfile } from '../data';
import PhoneInputBox from '../../../../components/phone-number';

const ProjectSettingModal = ({ updateItem }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [clientProfileItem, setClientProfileItem] = useState('');
  const [date, setDate] = useState(null);
  const [contact, setContact] = useState({});
  const [selectDuration, setSelectDuration] = useState('months');
  const [loading, setLoading] = useState(false);

  const navItems = [
    { eventKey: "overview", icon: "overview.png", label: "Project Overview" },
    { eventKey: "users", icon: "users.png", label: "Users" },
    { eventKey: "budget", icon: "budget.png", label: "Budget" },
    { eventKey: "labels", icon: "labels.png", label: "Labels" },
    { eventKey: "checklist", icon: "checklist.png", label: "Checklist" },
    { eventKey: "attachment", icon: "attach-file.png", label: "Attachment" },
  ];

  useEffect(() => {
    const data = ClientProfile
    setClientProfileItem(data);
    if (data?.client_number) {
      setContact({
        client_number: data?.client_number,
      })
    }
    if (data?.contract_duration) {
      const currentDuration = data?.contract_duration.split(" ")[1] || "";
      setSelectDuration(currentDuration)
    }
    if (data?.start_date) {
      const formattedDate = moment(data?.start_date).format("YYYY-MM-DD");
      setDate(formattedDate);
    }
  }, []);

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

  const today = new Date();
  return (
    <>
      <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
        <div className='tab-nav-block'>
          <Nav variant="pills">
            {isArrayValid(navItems)?.map((item, index) => (
              <Nav.Item key={index}>
                <Nav.Link eventKey={item.eventKey}>
                  <img src={require(`../../../../assets/images/agency-icons/${item.icon}`)} alt={item?.label} />
                  <span>{item?.label}</span>
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </div>
        <Tab.Content>
          <Tab.Pane eventKey="overview">
            {activeTab === 'overview' &&
              <div className='card-content'>
                <div className='project-name-action'>
                  <div className='project-name'>
                    <div className='project-logo'>
                      <img src={getFaviconUrl(clientProfileItem?.url)} alt={clientProfileItem?.title} />
                    </div>
                    <h6>{clientProfileItem?.title && clientProfileItem?.title}</h6>
                  </div>
                  <div className='action-btn'>
                    <button className='btn btn-sm btn-secondary'>
                      <i className="ri-shut-down-line font-size-16"></i>Deactivate
                    </button>
                    <button className='btn btn-sm btn-danger'>
                      <i className="ri-delete-bin-5-fill font-size-16"></i>Delete
                    </button>
                  </div>
                </div>
                <div className='project-form row g-3 mb-3'>
                  <div className="form-group col-md-6 col-lg-4">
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
                  <div className="form-group col-md-6 col-lg-4">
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
                  <div className="form-group col-md-6 col-lg-4">
                    <label className="form-label">Website URL</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Url"
                      value={clientProfileItem?.url ?? ''}
                      name="url"
                      disabled
                    />
                  </div>
                  <div className="form-group col-md-6 col-lg-4">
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
                  <div className="form-group col-md-6 col-lg-4">
                    <label className="form-label">Start Date</label>
                    <div className='daterangepicker-block coupon-datepicker'>
                      <DatePicker
                        highlightToday={false}
                        minDate={new Date(today.getFullYear(), today.getMonth(), today.getDate())}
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
                  <div className="form-group col-md-6 col-lg-4 contract-duration">
                    <label className='form-label' for="contract-duration">Contract Duration</label>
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
                  <div className="form-group col-md-6 col-lg-4">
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
                  <div className="form-group col-md-6 col-lg-8">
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
                </div>
                <div className='action-btn text-end'>
                  <button className='btn btn-sm btn-green min-100' disabled={loading}>
                    Save {loading && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div>
              </div>
            }
          </Tab.Pane>
          <Tab.Pane eventKey="users">
            {activeTab === 'users' &&
              <ProjectUsers
                updateItem={updateItem}
              />
            }
          </Tab.Pane>
          <Tab.Pane eventKey="budget">
            {activeTab === 'budget' &&
              <ProjectBudget
                updateItem={updateItem}
              />
            }
          </Tab.Pane>
          {/* <Tab.Pane eventKey="billing">
            <ProjectBilling />
          </Tab.Pane> */}
          <Tab.Pane eventKey="labels">
            {activeTab === 'labels' &&
              <ProjectLabels
                updateItem={updateItem}
              />
            }
          </Tab.Pane>
          <Tab.Pane eventKey="checklist">
            {activeTab === 'checklist' &&
              <ProjecChecklist
                updateItem={updateItem}
              />
            }
          </Tab.Pane>
          <Tab.Pane eventKey="attachment">
            {activeTab === 'attachment' &&
              <ProjectAttachment
                updateItem={updateItem}
              />
            }
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </>
  )
}

export default ProjectSettingModal