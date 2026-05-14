import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Modal, } from 'react-bootstrap';
import DashboardAddProject from '../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import UpdateProject from '../Projects/UpdateProject';
import QuestionsPage from '../QuestionsScreen';
import AgencyDashboardPage from '../AgencyDashboard';
import AgencyDashboardPageSection from '../AgencyDashboard/index-new';

export default function AllProjectsDashboard() {
  const [projectId, setProjectId] = useState("");
  const [showUpdate, setShowUpdate] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const { userInfo } = useSelector((state) => state);
  const [userModalShow, setUserModalShow] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const signup_email = atob(localStorage.getItem('signup_email'));
  const isNewUser = localStorage.getItem('isNewUser');
  const payment_info = localStorage.getItem('payment_info');

  useEffect(() => {
    if (payment_info) {
      setShowPlanModal(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payment_info]);

  useEffect(() => {
    if (userInfo?.userInfo?.user_sub_details?.length === 0) {
      if (isNewUser === true || signup_email === userInfo?.userInfo?.email) {
        setShowPlanModal(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  const handleCloseAdd = () => {
    setShowAdd(false);
    localStorage.removeItem('project_modal');
  }

  useEffect(() => {
    localStorage.setItem("menu_item", 'client-dashboard');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
  };

  const handleCloseUpdate = () => setShowUpdate(false);

  return (
    <>
      {showPlanModal ? <QuestionsPage setShowPlanModal={setShowPlanModal} /> : <>
        <AgencyDashboardPageSection
          handleShowAdd={handleShowAdd}
        />
      </>}
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject setShowAdd={setShowAdd} setUserModalShow={setUserModalShow} all_project={true} />
          </div>
        </>
      </Modal>
      {showAdd && <UserDashboardAssignProject
        setUserModalShow={setUserModalShow}
        userModalShow={userModalShow}
        all_project_user={true}
        setShowAdd={setShowAdd}
      />}
      <Modal show={showUpdate} onHide={handleCloseUpdate} size="xl" centered className='project-modal add-user-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4 className='mb-0'>Update Project Details</h4>
                  <div className='close-icon' onClick={handleCloseUpdate}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <div className='modal-card-body p-4'>
                  <UpdateProject
                    projectId={projectId}
                    setShowUpdate={setShowUpdate}
                    project_page={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
}
