import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom'

const Footer = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const currYear = new Date().getFullYear();
  return (
    <>
    <div className='main-footer'>
      <div className='row g-2'>
        <div className='col-md-6'><span>© Copyright {currYear} DM Cockpit.</span></div>
        <div className='col-md-6'>
          <div className='text-md-end'>
            <ul className='link-list'>
              {/* <li><a style={{cursor:'pointer'}}>Report a Bug</a></li> */}
              <li><Link target='_blank' to="https://www.dmcockpit.com/report-bug">Report a Bug</Link></li>
              <li><Link target='_blank' to="https://www.dmcockpit.com/contact-us">Contact us</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <Modal show={show} onHide={handleClose} centered className='support-modal'>
      <div className="modal-header ghead">
        <h5 className="modal-title">DM Cockpit support request</h5>
        <button type="button" className="btn-close" onClick={handleClose}></button>
      </div>
      <div className='modal-body'>
        <p>Noticed incorrect rankings, system or translation errors? Report them here. Your feedback will help us a lot!</p>
        <form>
          <div className="mb-3 form-group">
            <label className="form-label">Name:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              // value={createItem?.label ?? ""}
              name="label"
              // onChange={handleCreateChange}
            />
            {/* {labelError && <small className="text-danger">{labelError}</small>} */}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Email:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Email"
              // value={createItem?.label ?? ""}
              name="label"
              // onChange={handleCreateChange}
            />
            {/* {labelError && <small className="text-danger">{labelError}</small>} */}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">URL:</label>
            <input
              type="text"
              className="form-control"
              placeholder="URL"
              // value={createItem?.label ?? ""}
              name="label"
              // onChange={handleCreateChange}
            />
            {/* {labelError && <small className="text-danger">{labelError}</small>} */}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Comments:</label>
            <textarea className="form-control"
            placeholder="Comments" rows="5"></textarea>
            {/* {labelError && <small className="text-danger">{labelError}</small>} */}
          </div>

          <div className='action-btn'>
            <button type='button' className='btn btn-secondary btn-sm' onClick={handleClose}>Cancel</button>
            <button type="button" className='btn btn-primary btn-sm'>Send</button>
          </div>
        </form>
      </div>
    </Modal>
    </>
  )
}

export default Footer
