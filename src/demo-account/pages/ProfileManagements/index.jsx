import React, { useEffect, useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import EditProfileDetail from "./components/editProfile";
import ApiKey from "./components/api";
import Company from "../Company";
import UserManagement from "../UserManagements";
import { userProfileData } from "./data";

const ProfileManageMent = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile')
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key');
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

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
  return (
    <>
      <div className="breadcrumb">
        {userProfileData?.email_verified_at && <li><Link to="/project">Dashboard</Link></li>}
        <li>Profile Management</li>
      </div>
      <div className="profile-wrapper">
        <Tabs defaultActiveKey={'profile'} activeKey={activeTab} className="nav-tabs-custom-1" onSelect={(key) => handleTabChanges(key)}>
          <Tab eventKey="profile" title={<><i className="ri-user-line"></i> Profile Management</>}>
            <div className="edit-profile-block mt-3">
              <EditProfileDetail />
            </div>
          </Tab>
          <Tab eventKey="usermanagement" title={<><i className="ri-group-line"></i> Team Management</>}>
            <div className="edit-profile-block mt-3">
              {activeTab === 'usermanagement' && <UserManagement />}
            </div>
          </Tab>
          <Tab eventKey="white-labels" title={<><i className="ri-price-tag-line"></i> White Labels</>}>
            <div className="edit-profile-block mt-3">
              {activeTab === 'white-labels' && <Company />}
            </div>
          </Tab>
          <Tab eventKey="api" title={<><i className="ri-code-view"></i> API</>}>
            <div className="edit-profile-block mt-3">
              <ApiKey />
            </div>
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default ProfileManageMent
