import React, { useState } from 'react'
import { Modal } from 'react-bootstrap'
import CreatePost from './components/create-post';
import PostNotes from './components/notes';
import CreatePostModal from './components/create-post-modal';

const FbSchedulingPage = () => {
  const [showPost, setShowPost] = useState(false);
  const [last7DaysCount, setLast7DaysCount] = useState('');
  const handleClosePost = () => {
    setShowPost(false);
  }
  const handleShowPost = () => {
    setShowPost(true);
  }
  return (
    <>
      <div className='scheduling-block analytics-card'>
        <div className='row mb-4 g-4'>
          <div className='col-md-6 col-lg-4'>
            <div className='card'>
              <div className='title-text'>
                <h6 className='mb-0'>NOTIFICATIONS</h6>
              </div>
              <div className='card-body'>
                <ul className='decimal-list text-danger'>
                  {/* {notificationList ? <li>{notificationList}</li> : ''} */}
                </ul>
              </div>
            </div>
          </div>
          <div className='col-md-6 col-lg-4'>
            <div className='card'>
              <div className='title-text'>
                <h6 className='mb-0'>PUBLISHED Post In Last 7 Days</h6>
              </div>
              <div className='card-body publish-block'>
                <div className='publish-count'>{last7DaysCount}</div>
              </div>
            </div>
          </div>
          <div className='col-md-6 col-lg-4'>
            <PostNotes />
          </div>
        </div>
        <div className='createpost-block card mb-0'>
          <div className='card-body'>
            <div className='title-list-block'>
              <button className='btn btn-primary btn-sm' onClick={handleShowPost}><i className="ri-add-circle-fill me-1 font-size-16"></i>Create Post</button>
            </div>
            <CreatePost
              setLast7DaysCount={setLast7DaysCount}
            />
          </div>
        </div>
      </div>
      <Modal className='scheduling-modal' show={showPost} onHide={handleClosePost} centered keyboard={false} size={'xl'} backdrop="static">
        <div className="modal-header ghead">
          <h5 className="modal-title">CREATE NEW POST</h5>
          <button type="button" className="btn-close" onClick={handleClosePost}></button>
        </div>
        <div className='modal-body'>
          <CreatePostModal
            setShowPost={setShowPost}
          />
        </div>
      </Modal>
    </>
  )
}

export default FbSchedulingPage
