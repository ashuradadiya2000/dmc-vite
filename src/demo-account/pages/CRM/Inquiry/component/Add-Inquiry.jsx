import * as Yup from "yup";
import React, { useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import PhoneInput from "react-phone-input-2";
import PhoneInputBox from "../../../../../components/phone-number";

const AddInquiryModal = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
  }

  const initialValues = {
    name: "",
    email: "",
    mobile: "",
    how_did_you_hear: "",
    address: "",
    postcode: "",
    message: "",
    company_name: "",
    service: "",
    url: "",
    budget: "",
    location: "",
    deal_amount: "",
    comment: "",
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    mobile: Yup.string().required("Mobile number is required"),
    url: Yup.string().url("Please enter a valid URL"),
    budget: Yup.number()
      .typeError("Budget must be a number")
      .min(1, "Budget must be greater than 0"),
  });

  const handleKeyDown = (event, setFieldValue, values) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      const today = new Date().toLocaleDateString();
      setFieldValue('comment', values.comment + '\n\n' + today + '\n');
    }
  };

  return (
    <>
      <button className="btn btn-primary btn-sm white-space" onClick={handleShow} >
        Add Inquiry
      </button>
      <Modal show={show} size="xl" onHide={handleClose} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title"> Inquiry Form </h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <Modal.Body>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <Form>
                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="name" className="form-label">
                      Name <span className="text-danger">*</span>
                    </label>
                    <Field type="text" id="name" name="name" className="form-control" placeholder="Enter name" />
                    <ErrorMessage name="name" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="mobile" className="form-label">
                      Mobile <span className="text-danger">*</span>
                    </label>
                    <PhoneInputBox
                      value='mobile'
                      onChange={(value) => setFieldValue("mobile", value)}
                    />
                    <ErrorMessage name="mobile" component="div" className="text-danger" />
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="how_did_you_hear" className="form-label">
                      How did you hear
                    </label>
                    <Field type="text" id="how_did_you_hear" name="how_did_you_hear" className="form-control" placeholder="Enter text" />
                    <ErrorMessage name="how_did_you_hear" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <Field type="email" id="email" name="email" className="form-control" placeholder="Enter email" />
                    <ErrorMessage name="email" component="div" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="address" className="form-label">
                      Address
                    </label>
                    <Field type="text" id="address" name="address" className="form-control" placeholder="Enter address" />
                    <ErrorMessage name="address" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="postcode" className="form-label">
                      Postcode
                    </label>
                    <Field type="text" id="postcode" name="postcode" className="form-control" placeholder="Enter postcode" />
                    <ErrorMessage name="postcode" component="div" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="location" className="form-label">
                      Location
                    </label>
                    <Field type="text" id="location" name="location" className="form-control" placeholder="Enter location" />
                    <ErrorMessage name="location" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="company_name" className="form-label">
                      Company Name
                    </label>
                    <Field
                      type="text"
                      id="company_name"
                      name="company_name"
                      className="form-control"
                      placeholder="Enter company name"
                    />
                    <ErrorMessage
                      name="company_name"
                      component="div"
                      className="text-danger"
                    />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="service" className="form-label">
                      Service
                    </label>
                    <Field type="text" id="service" name="service" className="form-control" placeholder="Enter service" />
                    <ErrorMessage name="service" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="url" className="form-label">
                      URL
                    </label>
                    <Field type="url" id="url" name="url" className="form-control" placeholder="Enter url" />
                    <ErrorMessage name="url" component="div" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="budget" className="form-label">
                      Budget
                    </label>
                    <Field type="text" id="budget" name="budget" className="form-control" placeholder="Enter budget" />
                    <ErrorMessage name="budget" component="div" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="deal-amount" className="form-label"> Deal Amount </label>
                    <Field type="text" id="deal-amount" name="deal_amount" className="form-control" placeholder="Enter deal amount" />
                    <ErrorMessage name="deal_amount" component="div" className="text-danger" />
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={12}>
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <Field
                      as="textarea"
                      id="message"
                      name="message"
                      className="form-control"
                      placeholder="Enter message"
                      rows="3"
                    />
                    <ErrorMessage name="message" component="div" className="text-danger" />
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col>
                    <label htmlFor="comment" className="form-label">
                      Comment <span className="text-danger">*</span> <span className="text-muted">(Press Enter to add today's date) (If Shift + Enter then start new line )</span>
                    </label>
                    <Field
                      as="textarea"
                      id="comment"
                      name="comment"
                      className="form-control"
                      placeholder="Enter comment"
                      rows="8"
                      onKeyDown={(event) => handleKeyDown(event, setFieldValue, values)}
                    />
                    <ErrorMessage name="comment" component="div" className="text-danger" />
                  </Col>
                </Row>

                <div className="action-btn text-end">
                  <button type="button" className="btn btn-sm btn-secondary me-2" disabled={isSubmitting} onClick={handleClose}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-sm btn-primary me-2" disabled={isSubmitting}>
                    Submit Inquiry
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddInquiryModal;
