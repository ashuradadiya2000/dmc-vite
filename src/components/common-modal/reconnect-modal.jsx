import React from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { WarningsIcons } from '../icons/icons';

const ReConnectModal = ({ show, onHide, connectAction, loadingToken, contentText, size, className }) => {
  return (
    <>
      <Modal show={show} onHide={onHide} centered className={`detele-modal ${className ? className : ''}`} size={size} backdropClassName="backdrop-overly-modal" backdrop="static" keyboard={false}>
        <div className="modal-body">
          <div className="delete-icons reconnect-icons">
            <div className="icon-content">
              <WarningsIcons />
            </div>
          </div>
          <div className="content-block">
            <h5>Reconnect Account</h5>
            <div className="font-size-16">{contentText}</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={() => onHide(false)} className="btn btn-secondary btn-sm">No , Cancel</button>
            <button type="button" onClick={connectAction} disabled={loadingToken} className="btn btn-warning btn-sm">Yes , Reconnect  {loadingToken && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ReConnectModal
