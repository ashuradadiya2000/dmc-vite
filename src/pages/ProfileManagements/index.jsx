import React, { useEffect, useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import UserManagement from "../UserManagements";
import ApiKey from "./components/api";
import MailNotification from "./components/mail-notification";
import SubUserManagement from "../SubUserManagements";
import ProjectRestoreList from "./components/project-restore";
import QuestionsPage from "../QuestionsScreen";
import EditProfileDetailNew from "./components/editProfile";
import { EditProFileIcon, MailNotificationsIcon, TeamUsersIcon } from "../../components/icons/icons";

const ProfileManageMent = () => {
  const navigate = useNavigate();
  const { role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key');
  const queryParams = new URLSearchParams(location.search);
  const { userPermissions } = useSelector((state) => state?.user);
  const signup_email = localStorage.getItem('signup_email') && atob(localStorage.getItem('signup_email'));
  const menu_item = localStorage.getItem('menu_item');
  const [activeTab, setActiveTab] = useState('profile')
  const [showPlanModal, setShowPlanModal] = useState(false);
  useEffect(() => {
    if (key) {
      setActiveTab(key);
    } else {
      setActiveTab('profile')
    }
    if (queryParams.get('mode') === 'white_label') {
      setActiveTab('white-labels');
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
  }, [key])

  const handleTabChanges = (key) => {
    setActiveTab(key);
  };

  useEffect(() => {
    if (signup_email === userInfo?.email || userInfo?.is_active === 3 || userInfo?.parent_user?.is_active === 3) {
      setShowPlanModal(true);
    }
    if (!menu_item) {
      localStorage.setItem("menu_item", 'summary');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  return (
    <>
      {(signup_email || showPlanModal) ? <QuestionsPage setShowPlanModal={setShowPlanModal} /> : <>
        <div className="breadcrumb">
          {userInfo?.email_verified_at && <li><Link to="/project">Dashboard</Link></li>}
          <li>Profile Management</li>
        </div>
        {userInfo?.email_verified_at &&
          <div className="profile-wrapper">
            <Tabs defaultActiveKey="profile" activeKey={activeTab} className="nav-tabs-custom-1" onSelect={handleTabChanges} >
              {/* Profile Management */}
              <Tab eventKey="profile" title={<><EditProFileIcon /> Profile Management</>}>
                <div className="mt-3">
                  {/* <EditProfileDetail /> */}
                  <EditProfileDetailNew />
                </div>
              </Tab>

              {/* Team Management */}
              {userPermissions?.includes("team_and_users") && ["admin", "sub_admin", "sub_assign_user"].includes(role) && (
                <Tab eventKey="usermanagement" title={<><TeamUsersIcon /> Team Management</>}>
                  <div className="edit-profile-block mt-3">
                    {activeTab === "usermanagement" && <UserManagement />}
                  </div>
                </Tab>
              )}

              {/* White Labels */}
              {/* {userPermissions?.includes("white_label") && !["super_admin", "cms", "client", "executive"].includes(role) && (
                <Tab eventKey="white-labels" title={<><i className="ri-price-tag-line"></i> White Labels</>}>
                  <div className="edit-profile-block mt-3">
                    {activeTab === "white-labels" && <WhiteLabels />}
                  </div>
                </Tab>
              )} */}

              {/* API */}
              {userPermissions?.includes("api") && ["admin", "sub_admin", "sub_assign_user"].includes(role) && (
                <Tab eventKey="api" title={<><i className="ri-code-view"></i> API</>}>
                  <div className="edit-profile-block mt-3">
                    <ApiKey />
                  </div>
                </Tab>
              )}

              {/* Project Restore */}
              {userPermissions?.includes("project_restore") && ["admin", "sub_admin", "sub_assign_user"].includes(role) && (
                <Tab eventKey="project_restore" title={<><i className="ri-loop-right-fill"></i> Project Restore</>}>
                  <div className="edit-profile-block mt-3">
                    {activeTab === "project_restore" && <ProjectRestoreList />}
                  </div>
                </Tab>
              )}

              {/* Mail Notifications */}
              {["client", "manager", "executive"].includes(role) && (
                <Tab eventKey="notifications" title={<><MailNotificationsIcon /> Mail Notifications</>}>
                  <div className="edit-profile-block mt-3">
                    {activeTab === "notifications" && <MailNotification />}
                  </div>
                </Tab>
              )}

              {/* Projects Management (Subuser) */}
              {userPermissions?.includes("team_and_users") && ["manager", "executive"].includes(role) && (
                <Tab eventKey="subuser" title={<><i className="ri-group-line"></i> Projects Management</>}>
                  <div className="edit-profile-block mt-3">
                    {activeTab === "subuser" && <SubUserManagement />}
                  </div>
                </Tab>
              )}
            </Tabs>
          </div>
        }
      </>}
    </>
  );
};

export default ProfileManageMent
