import React, { useState } from 'react'
import { CrmEmailIcon, EmailIcon, NotesIcon, PhoneIcon, UpcomingIcon, WoldIcon } from '../../../../../components/icons/icons';
import AvatarImg from "../../../../../assets/images/default-avatar.png";
import { Nav, Tab } from 'react-bootstrap';
import { cleanHTML, isArrayValid } from '../../../../../helper';
import NotesTab from './notes';
import { LeadEditorConfig } from '../../../../../components/EditorToolbar';
import TextEditorSection from '../../../../Report/components/Formatting/text-editor';
import EmailTab from './email-tab';
import { ActivityTab, AddActivity } from './activity-tab';

const PreviewModal = () => {
  const [content, setContent] = useState("");
  const [emailContent, setEmailContent] = useState("");
  const [activeTab, setActiveTab] = useState('notes');
  const [emailStatus, setEmailStatus] = useState(false);
  const [activityStatus, setActivityStatus] = useState(false);
  const [ccRecipient, setCcRecipient] = useState(false);
  const [bccRecipient, setBccRecipient] = useState(false);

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

  const navItems = [
    { eventKey: "notes", label: "Notes", icons: <NotesIcon /> },
    { eventKey: "upcoming_activity", label: "Upcoming Activity", icons: <UpcomingIcon /> },
    { eventKey: "emails", label: "Emails", icons: <CrmEmailIcon /> },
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
    setActivityStatus(false);
    setContent("");
  };
  return (
    <>
      <div className='modal-body'>
        <div className='lead-user-section'>
          <div className="lead-user-services">
            <div className="lead-header">
              <img src={AvatarImg} alt="Profile" className="profile-img" />
              <div className="lead-info">
                <h2>Jerome Bell</h2>
                <div className='icons-list'>
                  <span><EmailIcon /> jeromebell@gmail.com &nbsp; • &nbsp;</span>
                  <span><PhoneIcon /> (+91)7869978326 &nbsp; • &nbsp;</span>
                  <span><WoldIcon /> <a href="mailto:www.jeromebell.com">www.jeromebell.com</a></span>
                </div>
              </div>
              <div className="lead-socials">
                <i className="fa-brands fa-facebook"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-linkedin"></i>
              </div>
            </div>
            <div className="lead-details">
              <div className='card-item'><span>Lead Source</span><p>Social Media Ads</p></div>
              <div className='card-item'><span>Location</span><p>Mumbai</p></div>
              <div className='card-item'><span>Industry</span><p>Others</p></div>
              <div className='card-item'><span>Lead Owner</span><p>Gourav Kumar</p></div>
              <div className='card-item'><span>Service Requested</span><p>Design + Development</p></div>
              <div className='card-item'><span>Lead Status</span><div className="status positive">Positive</div></div>
              <div className='card-item'><span>Lead Created</span><p>12/02/25</p></div>
              <div className='card-item'><span>Company</span><p>Gbim Techno..</p></div>
            </div>

            <div className="lead-description">
              <span>Client Description</span>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            </div>
          </div>
          <div className='activity-label'>Last Activity: 2 Jan 2025 at 10:00 AM</div>
        </div>
        <div className='crm-chat-section'>
          <div className="lead-tab-block">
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
                <Tab.Pane eventKey="notes">
                  <div className="editor-btn-block">
                    <TextEditorSection
                      config={{
                        ...LeadEditorConfig,
                        placeholder: 'Write a note...',
                      }}
                      value={content ?? ''}
                      onChange={(val) => setContent(val)}
                    />
                    <div className='editor-action-btn'>
                      <button onClick={handleAddNote} className="btn-success btn btn-sm rounded-2 gap-2"><i className="ri-add-line align-middle font-size-18"></i> Add Note </button>
                    </div>
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="upcoming_activity">
                  <div className="editor-btn-block">
                    {activityStatus ? <AddActivity setActivityStatus={setActivityStatus} setActivityData={setActivityData} activityData={activityData} /> : <div className='emails-tab-content' onClick={() => setActivityStatus(true)}>Click here to add an activity..</div>}
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="emails">
                  {emailStatus ? <div className="editor-btn-block">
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
                        placeholder: '',
                      }}
                      value={emailContent ?? ''}
                      onChange={(val) => setEmailContent(val)}
                    />
                    <div className='editor-action-btn btn-group-block mb-0'>
                      <button className='btn btn-sm btn-white rounded-2 min-100' onClick={() => setEmailStatus(false)}>Cancel</button>
                      <button onClick={handleAddEmail} className="btn-success btn btn-sm rounded-2 gap-2"><i className="ri-send-plane-fill align-middle font-size-18"></i> Send </button>
                    </div>
                  </div> : <div className='emails-tab-content' onClick={() => setEmailStatus(true)}>Click here to add an compose email.</div>}
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </div>
          {activeTab === "notes" && <NotesTab setNotes={setNotes} notes={notes} />}
          {activeTab === "upcoming_activity" && <ActivityTab setActivityData={setActivityData} activityData={activityData} setActivityStatus={setActivityStatus} />}
          {activeTab === "emails" && !emailStatus && <EmailTab setEmailData={setEmailData} emailData={emailData} />}
        </div>
      </div >
    </>
  )
}

export default PreviewModal