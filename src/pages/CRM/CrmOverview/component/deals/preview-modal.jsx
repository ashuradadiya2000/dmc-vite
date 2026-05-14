import React, { useState } from 'react'
import { CrmEmailIcon, EmailCoverIcon, NotesBoardIcon, NotesIcon, PencilIcon, UpcomingIcon } from '../../../../../components/icons/icons';
import AvatarImg from "../../../../../assets/images/default-avatar.png";
import { Modal, Nav, Tab } from 'react-bootstrap';
import { cleanHTML, CrmSelectMenu, isArrayValid } from '../../../../../helper';
import NotesTab from './notes';
import { LeadEditorConfig } from '../../../../../components/EditorToolbar';
import TextEditorSection from '../../../../Report/components/Formatting/text-editor';
import EmailTab from './email-tab';
import TimeLineTab from './timeline-tab';
import { ActivityTab, AddActivity } from '../leads/activity-tab';
import AddContactRoles from './add-contact-roles';

const DealPreviewModal = () => {
  const [content, setContent] = useState("");
  const [noteStatus, setNoteStatus] = useState(false);
  const [emailStatus, setEmailStatus] = useState(false);
  const [activityStatus, setActivityStatus] = useState(false);
  const [emailContent, setEmailContent] = useState("");
  const [activeTab, setActiveTab] = useState('overview');
  const [ccRecipient, setCcRecipient] = useState(false);
  const [bccRecipient, setBccRecipient] = useState(false);
  const [contactModal, setContactModal] = useState(false);

  const handleContactModalClose = () => {
    setContactModal(false);
  }
  const handleContactModalShow = () => {
    setContactModal(true);
  }

  const [notes, setNotes] = useState([
    {
      id: 1,
      date: "Today at 4:53 PM",
      author: "Gourav Kumar",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      id: 2,
      date: "26 Jan 2025 at 4:53 PM",
      author: "Gourav Kumar",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
  ]);

  const [emailData, setEmailData] = useState([
    {
      id: 1,
      date: "12/04/25 10:45",
      author: "Gourav Kumar",
      text: "Sample meeting notes"
    },
    {
      id: 2,
      date: "12/04/25 10:45",
      author: "Gourav Kumar",
      text: "Follow-up for proposal meeting"
    }
  ]);

  const [activityData, setActivityData] = useState([
    {
      id: 1,
      due_date: "12/04/25 10:45",
      owner: "Gourav Kumar",
      subject: "Follow-up meeting for proposal",
      reminder: false,
    },
    {
      id: 2,
      due_date: "12/04/25 10:45",
      owner: "Gourav Kumar",
      subject: "Follow-up meeting for proposal",
      reminder: false,
    },
  ]);

  const [timeLineData, setTimeLineData] = useState([
    {
      id: 1,
      starDate: "18 June 2025",
      author: "By Gaurav Kumar",
      name: "Email Sent to sales@gbim.com",
      price: null,
      text: "Lead to Prospect",
      icons: <EmailCoverIcon />,
      dueDate: null
    },
    {
      id: 2,
      starDate: "18 June 2025",
      author: "By Gaurav Kumar",
      name: "Lead to Prospect",
      price: "9,000.00 to ₹ 45,000.00",
      text: "Probability (%) was updated from 10 to 50 Expected Revenue was updated from",
      icons: <PencilIcon />,
      dueDate: null
    },
    {
      id: 3,
      starDate: "13 June 2025",
      author: "By Gaurav Kumar",
      name: "Task added",
      price: null,
      text: "Update post meeting",
      icons: <NotesBoardIcon />,
      dueDate: null
    },
    {
      id: 4,
      starDate: "18 June 2025",
      author: "By Salomi Chavan",
      name: "Task closed",
      price: null,
      text: "Follow up for Proposal",
      icons: <NotesBoardIcon />,
      dueDate: "06/06/2025 to 09/06/2025"
    }
  ]);

  const navItems = [
    { eventKey: "overview", label: "Overview", icons: <NotesIcon /> },
    { eventKey: "notes", label: "Notes", icons: <NotesIcon /> },
    { eventKey: "upcoming_activity", label: "Upcoming Activity", icons: <UpcomingIcon /> },
    { eventKey: "emails", label: "Emails", icons: <CrmEmailIcon /> },
    { eventKey: "timeline", label: "Timeline", icons: <CrmEmailIcon /> },
  ];

  const handleAddNote = () => {
    if (!cleanHTML(content)) return;
    setNotes([
      {
        id: Date.now(),
        date: "Just now",
        author: "Gourav Kumar",
        text: content
      },
      ...notes
    ]);
    setContent("");
    setNoteStatus(false);
  };

  const handleAddEmail = () => {
    if (!cleanHTML(emailContent)) return;
    setEmailData([
      {
        id: Date.now(),
        date: "Just now",
        author: "Gourav Kumar",
        text: emailContent
      },
      ...emailData
    ]);
    setEmailContent("");
    setEmailStatus(false);
  };

  const handleActiveTab = (val) => {
    setActiveTab(val);
    setEmailStatus(false);
    setCcRecipient(false);
    setBccRecipient(false);
    setContent("");
  };

  const MailEditor = ({ onClick }) => {
    return (
      <>
        <div className='editor-btn-block'>
          <div className='email-input-editor'>
            <div className='user-first-column'>
              <div className='user-info-list'>
                <img src={AvatarImg} alt="" />
                <strong>Gaurav Kumar</strong>
              </div>
              &nbsp; • &nbsp; gauravkumar@gbim.com
            </div>
            <div className='user-second-column'>
              <div className='d-flex align-items-center gap-2 flex-wrap'>
                <strong className='default-value'>To</strong>
                <div className='user-tabs-item'>
                  <img src={AvatarImg} alt="" />
                  <span className='text'>Payal Rane</span>
                  <span className="close">×</span>
                </div>
              </div>
              <div className={`subject-name ms-auto ${ccRecipient ? 'w-100 active' : ''}`} onClick={() => setCcRecipient(true)}>
                {ccRecipient ? <> <strong className='default-value'>Cc</strong> <input className="form-control" type="text" name="ccrecipient" /> </> : 'Cc'}
              </div>
              <div className={`subject-name ${bccRecipient ? 'w-100' : ''}`} onClick={() => setBccRecipient(true)}>
                {bccRecipient ? <> <strong className='default-value'>Bcc</strong> <input className="form-control" type="text" name="bccRecipient" /> </> : 'Bcc'}
              </div>
            </div>
            <input
              className="form-control"
              type="text"
              placeholder="Subject"
              name="subject"
            // value={values?.subject}
            // onChange={handleChange}
            />
          </div>
          <TextEditorSection
            config={{
              ...LeadEditorConfig,
              placeholder: 'Click here to add an compose email.',
            }}
            value={emailContent ?? ''}
            onChange={(val) => setEmailContent(val)}
          />
        </div>
        <button className='btn btn-sm btn-danger rounded-2 min-100 me-2' onClick={() => { setEmailStatus(false); setEmailContent("") }}>Cancel</button>
        <button onClick={onClick} className="btn-success btn btn-sm rounded-2 gap-2 min-100"> Submit </button>
      </>
    )
  }

  const [selectedDetails, setSelectedDetails] = useState({ label: "Invoice Sent", value: "invoicesent", colour: '#E4FFEA' });
  const [selectedDeal, setSelectedDeal] = useState({ label: "Invoice Sent", value: "invoicesent", colour: '#E4FFEA' });
  const [selectedService, setSelectedService] = useState({ label: "Qualification", value: "qualification", colour: '#FFFCE4' });

  const optionsList = [
    { label: "Qualification", value: "qualification", colour: '#FFFCE4' },
    { label: "Prospect", value: "prospect", colour: '#E4FFFF' },
    { label: "Invoice Sent", value: "invoicesent", colour: '#E4FFEA' },
    { label: "Closed (won)", value: "closedwon", colour: '#FFE4E4' },
    { label: "Closed (Loss)", value: "closedloss", colour: '#E4E6FF' }
  ]

  return (
    <>
      <div className='modal-body'>
        <div className="deals-tab-block">
          <Tab.Container activeKey={activeTab} onSelect={handleActiveTab}>
            <Nav variant="pills">
              {isArrayValid(navItems)?.map((item, index) => {
                return (
                  <Nav.Item key={index}>
                    <Nav.Link eventKey={item?.eventKey}>{item?.icons}{item?.label}</Nav.Link>
                  </Nav.Item>
                );
              })}
            </Nav>
            <Tab.Content>
              <Tab.Pane eventKey="overview">
                <div className='qualification-tabs-block'>
                  <p>Start Date: <strong>19/06/25</strong></p>
                  <ul className='qualification-tabs'>
                    <li style={{ "--bgColor": "#6940E633" }}>Qualification</li>
                    <li style={{ "--bgColor": "#6940E666" }}>Prospect</li>
                    <li style={{ "--bgColor": "#6940E699" }}>
                      <CrmSelectMenu
                        className="invoice-select-dropdown"
                        options={optionsList || []}
                        value={selectedDetails ?? ''}
                        onChange={(val) => {
                          setSelectedDetails(val)
                        }}
                        isSearchable={false}
                      />
                    </li>
                    <li>Closed (Won)</li>
                    <li>Closed (Lose)</li>
                  </ul>
                </div>
                <div className="lead-user-services">
                  <div className="lead-header">
                    <h4>Deal Details</h4>
                  </div>
                  <div className="lead-details">
                    <div className='card-item'><span>Deal Stage</span>
                      <div className="invoice-select-dropdown" style={{ '--bg-color': `${selectedDeal?.colour}` }}>
                        <CrmSelectMenu
                          options={optionsList || []}
                          value={selectedDeal ?? ''}
                          onChange={(val) => {
                            setSelectedDeal(val)
                          }}
                          isSearchable={false}
                        />
                      </div>
                    </div>
                    <div className='card-item'><span>Value</span><p>₹ 46,400.00</p></div>
                    <div className='card-item'><span>Expected Close Date</span><p>23/07/2025</p></div>
                    <div className='card-item'><span>Probability %</span><p>70%</p></div>
                    <div className='card-item'><span>Service</span>
                      <div className="invoice-select-dropdown" style={{ '--bg-color': `${selectedService?.colour}` }}>
                        <CrmSelectMenu
                          options={optionsList || []}
                          value={selectedService ?? ''}
                          onChange={(val) => {
                            setSelectedService(val)
                          }}
                          isSearchable={false}
                        />
                      </div>
                    </div>
                    <div className='card-item'><span>Currency</span><p>INR</p></div>
                    <div className='card-item'><span>Exchange Rate</span><p>1</p></div>
                    <div className='card-item'><span>Deal Owner</span><p>Gaurav Kumar</p></div>
                  </div>

                  <div className="lead-description">
                    <span>Client Description</span>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  </div>
                </div>
                <div className='contact-person-section'>
                  <div className="lead-user-services">
                    <div className="lead-header">
                      <h4 className='mb-0'>Contact Person</h4>
                      <button className="btn-primary btn btn-sm rounded-2 gap-2 ms-auto" onClick={handleContactModalShow}><i className="ri-add-line align-middle font-size-18"></i> Add Contact Roles </button>
                    </div>
                    <div className="table-responsive">
                      <table className='contact-person-table table'>
                        <thead>
                          <tr>
                            <th>Contact Name</th>
                            <th>Account Name</th>
                            <th>Email</th>
                            <th>Role Name</th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* {isArrayValid(row?.accessData)?.map((el, i) => {
                            return (
                              <tr key={i}>
                                <td className="expand-cell"></td>
                                <td className="ps-3">
                                  <DraggableInnerCell
                                    index={i}
                                    item={el}
                                    parentName={row?.accessName}
                                    permissionData={permissionData}
                                    fetchPermissionsList={fetchPermissionsList}
                                  />
                                </td>
                              </tr>
                            );
                          })} */}
                          <tr>
                            <td>Swapnil singh</td>
                            <td>Samarth Power Solutions</td>
                            <td>swapnil@sps.com</td>
                            <td>Design lead</td>
                          </tr>
                          <tr>
                            <td>Visaakaa</td>
                            <td>Samarth Power Solutions</td>
                            <td>visakaa@sps.com</td>
                            <td>Co-founder</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="notes">
                <div className='tab-action-button'>
                  {noteStatus ? <>
                    <div className='editor-btn-block'>
                      <TextEditorSection
                        config={{
                          ...LeadEditorConfig,
                          placeholder: 'Write a note...',
                        }}
                        value={content ?? ''}
                        onChange={(val) => setContent(val)}
                      />
                    </div>
                    <button className='btn btn-sm btn-danger rounded-2 min-100 me-2' onClick={() => { setNoteStatus(false); setContent("") }}>Cancel</button>
                    <button onClick={handleAddNote} className="btn-success btn btn-sm rounded-2 gap-2 min-100"> Submit </button>
                  </> :
                    <button onClick={() => setNoteStatus(true)} className="btn-success btn btn-sm rounded-2 gap-2"><i className="ri-add-line align-middle font-size-18"></i> Add Note </button>
                  }
                </div>
                <NotesTab setNotes={setNotes} notes={notes} />
              </Tab.Pane>
              <Tab.Pane eventKey="upcoming_activity">
                <div className="editor-btn-block">
                  {activityStatus ? <AddActivity setActivityStatus={setActivityStatus} setActivityData={setActivityData} activityData={activityData} /> : <div className='tab-action-button'>
                    <button className="btn-gray-light btn btn-sm rounded-2 gap-2" onClick={() => setActivityStatus(true)}><i className="ri-add-line align-middle font-size-18"></i> Add Activity </button>
                  </div>}
                  <ActivityTab setActivityData={setActivityData} activityData={activityData} setActivityStatus={setActivityStatus} />
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="emails">
                <div className='tab-action-button'>
                  {emailStatus ? <>
                    <MailEditor
                      onClick={handleAddEmail}
                    />
                  </> :
                    <button onClick={() => setEmailStatus(true)} className="btn-gray-light btn btn-sm rounded-2 gap-2"><i className="ri-add-line align-middle font-size-18"></i> Write Email </button>
                  }
                </div>
                <EmailTab setEmailData={setEmailData} emailData={emailData} />
              </Tab.Pane>
              <Tab.Pane eventKey="timeline">
                <TimeLineTab setTimeLineData={setTimeLineData} timeLineData={timeLineData} />
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </div>
      </div>
      <Modal backdrop="static" keyboard={false} className="add-features-modal" size={'md'} show={contactModal} onHide={handleContactModalClose} centered>
        <>
          {/* <div className="modal-header ghead">
            <h5 className="modal-title">Add Contact Roles</h5>
            <button type="button" className="btn-close" onClick={handleContactModalClose}></button>
          </div> */}
          <AddContactRoles handleContactModalClose={handleContactModalClose} />
        </>
      </Modal>
    </>
  )
}

export default DealPreviewModal