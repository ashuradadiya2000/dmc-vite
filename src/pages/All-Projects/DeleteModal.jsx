import copy from 'copy-to-clipboard';
import React, { useRef, useState } from 'react'
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap'

const DeleteProjectModal = ({ show, onHide, handleDeleteProject, deleteloading, setProjectUrlInput, projectUrlInput, projectUrl }) => {
  const textRef = useRef();
  const [copyMessage, setCopyMessage] = useState('');
  const copyToClipboard = () => {
    let copyText = textRef.current.value;
    let isCopy = copy(copyText);
    if (isCopy) {
      setCopyMessage('Copied!');
      setTimeout(() => {
        setCopyMessage('');
      }, 4000);
    }
  };
  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="delete-keyword-modal"
        show={show}
        onHide={onHide}
        size={'md'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Delete Project </h5>
            <button type="button" className="btn-close" onClick={onHide} ></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <div className="mb-3">
                <label className="mb-2 font-size-16">
                  Are you want sure Move to this project in trash?
                </label>
                <input
                  type="text"
                  value={projectUrlInput}
                  className="form-control"
                  placeholder="Please Enter Company Name"
                  onChange={(e) => setProjectUrlInput(e.target.value)}
                />
              </div>
              <div className='project-name-link'>
                <input
                  readOnly
                  placeholder="project name"
                  type="text"
                  className='form-control'
                  value={projectUrl?.title ?? ''}
                  ref={textRef}
                />
                <OverlayTrigger overlay={<Tooltip className="url-tooltip">{copyMessage ? copyMessage : 'Copy to Clipboard'}</Tooltip>}>
                  <span onClick={copyToClipboard} className='copy-btn'><i className="ri-file-copy-line"></i></span>
                </OverlayTrigger>
              </div>
            </div>
            <div className="action-btn text-end">
              <button className={deleteloading ? 'btn btn-danger btn-sm disabled' : 'btn btn-danger btn-sm'} type="button" disabled={projectUrlInput === projectUrl?.title ? false : true}
                onClick={handleDeleteProject}>Yes, Delete Project
                {deleteloading && <Spinner className="ms-2" size='sm' />}
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default DeleteProjectModal
