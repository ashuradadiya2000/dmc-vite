import React from "react";
import { Modal } from "react-bootstrap";
import SearchSelect from "../../../../../components/select";
import { serviceData } from "../../../../../pages/AgencyDashboard/defultdata";

const InviteUsersModal = ({ show, handleClose }) => {

  return (
    <Modal
      backdropClassName="backdrop-overly"
      className="agency-modal invite-user-modal"
      show={show}
      onHide={handleClose}
      size={'md'}
      centered
      backdrop="static"
    >
      <>
        <div className="modal-header">
          <h5 className="modal-title">Invite Users</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className="modal-body">
          <div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">First Name <span className="text-danger">*</span></label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="First Name"
                    name="first_name"
                  />
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Last Name <span className="text-danger">*</span></label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Last Name"
                    name="last_name"
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <label className="form-label">Email<span className="text-danger">*</span></label>
              <input
                className="form-control"
                type="text"
                placeholder="Email"
                name="email"
              />
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Department<span className="text-danger">*</span></label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Department"
                    name="department"
                  />
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Service<span className="text-danger">*</span></label>
                  <SearchSelect
                    options={serviceData || ""}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    placeholder="Select service"
                  // onChange={(obj) => setFieldValue("services", obj?.value || null)}
                  // value={serviceData?.find((user) => user.value === values.services) || null}
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <label className="form-label">User Type<span className="text-danger">*</span></label>
              <div className="user-type row g-3">
                <div className='col-md-6'>
                  <div className={`form-control `}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="designation"
                      value="Project Manager"
                    />
                    Project Manager
                  </div>
                </div>
                <div className='col-md-6'>
                  <div className={`form-control `}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="designation"
                      value="Client"
                    />
                    Client
                  </div>
                </div>
              </div>
            </div>
            <div className="action-block">
              <button className='btn btn-primary btn-sm' type="submit" >
                Invite <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
        </div>
      </>
    </Modal>
  );
};

export default InviteUsersModal;
