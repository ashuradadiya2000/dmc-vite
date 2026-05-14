import React, { useState } from 'react'
import { Form, Modal, Spinner } from 'react-bootstrap';
import DatePicker from 'react-multi-date-picker';
import SearchSelect from '../../../../../components/select';
import AvatarImg from '../../../../../assets/images/default-avatar.png';
import moment from 'moment';
import { currentListData, paymentModeData, serviceData } from '../../../../../pages/AgencyDashboard/defultdata';

const AddBudgetModal = ({ show, onHide }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectContract, setSelectContract] = useState({ type: null });

  const handleClose = () => {
    document.body.click();
    onHide();
  }
  const handleFileRemove = () => {
    document.getElementById('file-input').value = '';
  };


  const handleChangeFields = (e) => {
    setSelectContract({ type: e.target.id });
  };

  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal"
        show={show}
        onHide={handleClose}
        size={'lg'}
        centered
        backdrop="static"
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">Add Service</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Service <span className="text-danger">*</span></label>
                  <SearchSelect
                    options={serviceData || ""}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    placeholder="Select Service"
                  />
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Auto Renewal</label>
                  <Form.Check
                    type="checkbox"
                    id="auto_renewal"
                    label="Auto Renewal"
                    name="is_auto_renewal"
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Budget <span className="text-danger">*</span></label>
                  <div className="input-group budget-currency-dropdown">
                    <SearchSelect
                      className="currency-budget-dropdown"
                      options={currentListData || ""}
                      getOptionLabel={(opt) => opt.code}
                      getOptionValue={(opt) => opt.name}
                      placeholder="Currency"
                      formatOptionLabel={currentListData => (
                        <div className="project-item">
                          <div className='icons'>{currentListData?.symbol_native}</div>
                          <span className='text-capitalize'>{currentListData?.code}</span>
                        </div>
                      )}
                      maxMenuHeight={150}
                    />
                    <input
                      className="form-control"
                      type="number"
                      placeholder="Enter budget"
                      name="budget"
                    />
                  </div>
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Payment Mode <span className="text-danger">*</span></label>
                  <SearchSelect
                    options={paymentModeData || ""}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    placeholder="Select Payment Mode"
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Start Date <span className="text-danger">*</span></label>
                  <div className='daterangepicker-block coupon-datepicker'>
                    <DatePicker
                      highlightToday={false}
                      name="start_date"
                      placeholder='Start date'
                    />
                  </div>
                </div>
                <div className='col-md-6'>
                  <label className="form-label">End Date <span className="text-danger">*</span></label>
                  <div className='daterangepicker-block coupon-datepicker'>
                    <DatePicker
                      highlightToday={false}
                      name="due_date"
                      placeholder="Due date"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='form-group'>
              <label className="form-label mb-3">Contract link <small>(add link of the document or add attachment)</small> <span className="text-danger">*</span></label>
              <Form.Check
                inline
                label="Attachment"
                name="contract"
                type="radio"
                id="attachment"
                checked={selectContract?.type === 'attachment'}
                onChange={handleChangeFields}
              />
              <Form.Check
                inline
                label="Contract link"
                name="contract"
                type="radio"
                id="contract_link"
                checked={selectContract?.type === 'contract_link'}
                onChange={handleChangeFields}
              />
              {selectContract?.type === 'attachment' ? <>
                <div className="attachment-input pt-2">
                  <div className="attachment-icon">
                    <img
                      className="profile-user-img"
                      src={AvatarImg}
                    />
                  </div>

                  <button className='form-label' onClick={handleFileRemove}><i className="ri-close-fill"></i></button>
                  <label htmlFor="file-input" className={`form-label mb-0`}>
                    <i className="ri-pencil-fill"></i>
                  </label>
                  <input
                    className="form-control"
                    id="file-input"
                    type="file"
                    name="attachment"
                    accept=".jpeg, .png, .jpg, .svg, .pdf, .csv, .xlsx, .xls"
                    hidden
                  />
                </div>
              </> : <>
                <label className="form-label">Contract link <span className="text-danger">*</span></label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter Link"
                  name="contract_link"
                />
              </>}
            </div>

            <div className="action-block">
              <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
                Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddBudgetModal
