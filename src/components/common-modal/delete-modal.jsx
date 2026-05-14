import React from 'react'
import { Modal } from 'react-bootstrap'

const DeleteModal = ({ show, onHide, btnComponent, contentText, modalHeader, modalTitle, size, backdropClassName, className, wpPage, custom_content }) => {
  return (
    <>
      <Modal show={show} onHide={onHide} centered className={`detele-modal ${className ? className : ''}`} size={size} backdropClassName={backdropClassName}>
        {modalHeader ?
          <div className="modal-header ghead">
            <h5 className="modal-title">{modalTitle}</h5>
            <button type="button" className="btn-close" onClick={onHide}></button>
          </div> : ''}
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content">!</div>
          </div>
          <div className="content-block">
            <h5>{custom_content ? "Account" : 'Delete!'}</h5>
            <div className="font-size-16">
              {custom_content ? contentText : <>
                Are you sure, you want to delete this {wpPage ? <><strong>{contentText}</strong></> : contentText}?
              </>}
            </div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={onHide} className="btn btn-secondary btn-sm">No , Cancel</button>
            {btnComponent}
          </div>
        </div>
      </Modal>
    </>
  )
}

export default DeleteModal
