import React, { useEffect, useState } from 'react'
import DashboardTable from './dashboard-table';
import { Modal } from 'react-bootstrap';
import AddProjectPage from '../AddProjectForm';
import { dashboardData } from './data';

const RankingDashboardPage = () => {
  const [projectList, setProjectList] = useState([]);
  const [projectPageShow, setProjectPageShow] = useState(false);
  const handleCloseProjectPage = () => setProjectPageShow(false);
  const [loading, setLoading] = useState(false);
  const [IsUpdated, setIsUpdated] = useState(false);

  const handleShowProjectPage = () => {
    setProjectPageShow(true);
    ['add_project_status', 'update_project', 'project_title','project_name','table_name']?.forEach(key => localStorage.removeItem(key));
  }

  const handleShowUpdate = (item) => {
    localStorage.setItem('project_name', btoa(item?.url));
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    localStorage.setItem("setup_project", false);
    localStorage.removeItem("ranking_dashboard");
    localStorage.setItem('update_project', true);
    localStorage.setItem('ranking_project', true);
    setProjectPageShow(true);
  };
  
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setProjectList(dashboardData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dashboardData]);

  return (
    <>
      <DashboardTable
        loading={loading}
        data={projectList}
        handleShowProjectPage={handleShowProjectPage}
      />
      <Modal backdrop="static" keyboard={false} show={projectPageShow} onHide={handleCloseProjectPage} size="xl" centered className='project-flow-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setProjectPageShow}
              setIsUpdated={setIsUpdated}
              ranking_addProject={true} />
          </div>
        </>
      </Modal>
    </>
  )
}

export default RankingDashboardPage