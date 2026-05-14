import React, { useEffect, useState } from "react";
import { Modal, Row, Col, Spinner } from "react-bootstrap";
import SearchSelect from "../../../../../components/select";
import { useSelector } from "react-redux";
import Select, { components } from 'react-select';
import PhoneInputBox from "../../../../../components/phone-number";

const UpdateInquiryModal = ({ fetchInquiryList, inquiryItem, handleClose }) => {
  const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const [projectInquiryItem, setProjectInquiryItem] = useState('');
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState({});
  const [selectStatus, setSelectStatus] = useState("");

  const customStyles = {
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#f8f8f8',
    }),
    option: (provided, state) => ({
      ...provided,
      color: state.data.colour,
      backgroundColor: state.isSelected
        ? `${state.data.colour}33`
        : state.isFocused
          ? `${state.data.colour}33`
          : 'transparent',
    }),
  };
  
  useEffect(() => {
    if (inquiryItem) {
      setProjectInquiryItem(inquiryItem);
      if (inquiryItem?.mobile) {
        setContact({
          mobile: inquiryItem?.mobile,
        })
      }
      const selectedLabel = statusList?.find(option => option.value === inquiryItem?.status);
      setSelectStatus(selectedLabel);
    }
    // fetchProjectInquiry();
  }, [inquiryItem]);

  const isEmpty = (value) => value === '' || value === null || value === undefined;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      const today = new Date().toLocaleDateString();
      const updatedComment = (projectInquiryItem.comment ? projectInquiryItem.comment : '') + '\n\n' + today + '\n';
      setProjectInquiryItem((prev) => ({
        ...prev,
        comment: updatedComment,
      }));
    }
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    const newValue = name === 'deal_amount' || name === 'budget' ? value?.replace(/[^0-9]/g, '') : value;
    setProjectInquiryItem({
      ...projectInquiryItem,
      [name]: newValue,
    });
  };
  return (
    <>
      <Modal.Body>
        <Row className="mb-3">
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Name <span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={projectInquiryItem?.name ?? ''}
                onChange={handleChangeFields}
                name="name"
              />
              {projectInquiryItem?.errors && (
                <small className="text-danger">{projectInquiryItem?.errors?.name}</small>
              )}
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">mobile <span className="text-danger">*</span></label>
              <PhoneInputBox
                value={contact?.mobile}
                onChange={(value, data, event, formattedValue) => {
                  setContact({
                    phone_code: data?.dialCode,
                    mobile: formattedValue
                  })
                }}
              />
              {projectInquiryItem?.errors && (
                <small className="text-danger">{projectInquiryItem?.errors?.mobile}</small>
              )}
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">How did you hear</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter text"
                value={projectInquiryItem?.how_did_you_hear ?? ''}
                onChange={handleChangeFields}
                name="how_did_you_hear"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={projectInquiryItem?.email ?? ''}
                onChange={handleChangeFields}
                name="email"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">address</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter address"
                value={projectInquiryItem?.address ?? ''}
                onChange={handleChangeFields}
                name="address"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Postcode</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter postcode"
                value={projectInquiryItem?.postcode ?? ''}
                onChange={handleChangeFields}
                name="postcode"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter location"
                value={projectInquiryItem?.location ?? ''}
                onChange={handleChangeFields}
                name="location"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter company name"
                value={projectInquiryItem?.company_name ?? ''}
                onChange={handleChangeFields}
                name="company_name"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Service</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter service"
                value={projectInquiryItem?.service ?? ''}
                onChange={handleChangeFields}
                name="service"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">URL</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter url"
                value={projectInquiryItem?.url ?? ''}
                onChange={handleChangeFields}
                name="url"
              />
              {projectInquiryItem?.errors && (
                <small className="text-danger">{projectInquiryItem?.errors?.url}</small>
              )}
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Budget</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter budget"
                value={projectInquiryItem?.budget ?? ''}
                onChange={handleChangeFields}
                name="budget"
              />
              {projectInquiryItem?.errors && (
                <small className="text-danger">{projectInquiryItem?.errors?.budget}</small>
              )}
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Deal Amount</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter deal amount"
                value={projectInquiryItem?.deal_amount ?? ''}
                onChange={handleChangeFields}
                name="deal_amount"
              />
              {/* {projectInquiryItem?.errors && (
                  <small className="text-danger">{projectInquiryItem?.errors?.deal_amount}</small>
                )} */}
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Message</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter message"
                value={projectInquiryItem?.message ?? ''}
                onChange={handleChangeFields}
                name="message"
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3 form-group">
              <label className="form-label">Status</label>
              <SearchSelect
                options={statusList || ""}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                onChange={(obj) => {
                  setSelectStatus(obj);
                }}
                value={selectStatus ?? ''}
                placeholder="Select Status..."
                styles={customStyles}
              />
            </div>
          </Col>
          <Col md={12}>
            <div className="mb-3 form-group">
              <label className="form-label">Comment <span className="text-danger">*</span> <span className="text-muted">(Press Enter to add today's date) (If Shift + Enter then start new line )</span></label>
              <textarea
                type="textarea"
                className="form-control"
                placeholder="Enter deal comment"
                value={projectInquiryItem?.comment ?? ''}
                onChange={handleChangeFields}
                name="comment"
                rows="8"
                onKeyDown={handleKeyDown}
              >
              </textarea>
              {projectInquiryItem?.errors && (
                <small className="text-danger">{projectInquiryItem?.errors?.comment}</small>
              )}
            </div>
          </Col>
        </Row>
        <div className="action-btn text-end">
          <button type="button" className="btn btn-sm btn-secondary me-2" disabled={loading} onClick={handleClose}> Cancel </button>
          <button type="submit" className="btn btn-sm btn-primary me-2" disabled={loading}>
            Update Inquiry {loading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </Modal.Body>
    </>
  );
};

export default UpdateInquiryModal;
