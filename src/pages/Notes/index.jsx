import React, { useState } from 'react'
import { BreadcrumbList, CreateProjectBtn, ProjectSettingBtn, safeAtob } from '../../helper';
import { useParams } from 'react-router-dom';
import PageTopheader from '../../components/connection-card/top-header';
import NotesCard from './notesData';
import ProjectSettingModal from '../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../components/project-user-modal';

const UserNotes = () => {
  const { id } = useParams();
  const [addCommentModal, setAddCommentModal] = useState(false);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

  return (
    <>
      <div className='title-list-block mb-2'>
        <BreadcrumbList
          className='mb-0'
          pageName="Notes"
          color="#9278E1"
        />
        <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
        <ProjectSettingBtn handleShow={setCreateProject} />
      </div>
      <PageTopheader
        urlName={project_title}
        projectName={project_name}
        bgColor="90deg, #2D023D 0%, #540B94 100%"
        pageName={<h5><strong>Project Management Notes</strong></h5>}
      />
      <div className='text-end mb-3'>
        <button className='btn btn-sm btn-primary gap-2' onClick={() => setAddCommentModal(true)}><i className="ri-add-line align-middle font-size-18"></i> Add Notes</button>
      </div>
      <div className='notes-wrapper-block'>
        <NotesCard
          projectId={atob(id)}
          show={addCommentModal}
          setShow={setAddCommentModal}
        />
      </div>
      <ProjectSettingModal
        updateItem={{ id: atob(id) }}
        handleClose={() => setCreateProject(false)}
        show={createProject}
      />
      <ProjectUserModal
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        userModalShow={userModalOpen}
        setUserModalShow={setUserModalOpen}
      />
    </>
  )
}

export default UserNotes