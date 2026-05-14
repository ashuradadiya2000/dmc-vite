import React, { useState } from 'react'
import NotesCard from '../../../Notes/notesData';

const UserComments = ({ updateItem }) => {
  const [addCommentModal, setAddCommentModal] = useState(false);
  return (
    <>
      <div className='tab-content-block agency-setup-project'>
        <div className='tab-title project-user-wrap'>
          <span>Notes</span>
          <div className='project-btn-wrap'>
            <button className="btn-service" onClick={() => setAddCommentModal(true)}>
              <span>Add Notes</span>
            </button>
          </div>
        </div>
        <div className='tab-body'>
          <NotesCard
            projectId={updateItem?.id}
            show={addCommentModal}
            setShow={setAddCommentModal}
          />
        </div>
      </div>
    </>
  )
}

export default UserComments