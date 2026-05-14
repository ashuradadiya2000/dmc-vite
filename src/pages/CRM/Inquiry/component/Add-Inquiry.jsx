import * as Yup from "yup";
import React, { useEffect, useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { AddInquiry, GetProjectInquiryId } from "../../../../services/crm";
import { useSelector } from "react-redux";
import usePermission from "../../../../helper/usePermission";
import SearchSelect from "../../../../components/select";
import PhoneInputBox from "../../../../components/phone-number";
import DatePicker from "react-multi-date-picker";
import moment from "moment";
import { UserListDetail } from "../../../../services/user-management";
import { CheckSubscription, emailRegex, errorToast, isArrayValid } from "../../../../helper";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

const AddInquiryModal = ({ refetch }) => {
  const { id } = useParams();
  const { expired, varified } = CheckSubscription();
  const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const [show, setShow] = useState(false);
  const [projectInquiryId, setProjectInquiryId] = useState('');
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const handleClose = () => setShow(false);
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleShow = () => {
    if (hasPermissions(['inquiry'])) {
      setShow(true);
      if (expired && varified) {
        fetchUserList();
      }
    }
  }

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

  const fetchProjectInquiry = async () => {
    try {
      const { data, status } = await GetProjectInquiryId(atob(id));
      if (status === 200) {
        setProjectInquiryId(data?.data);
      }
    } catch (error) {
       
      errorToast(error);
    }
  };

  useEffect(() => {
    fetchProjectInquiry();
  }, [id]);

  const initialValues = {
    name: null,
    email: null,
    mobile: null,
    how_did_you_hear: null,
    address: null,
    postcode: null,
    message: null,
    company_name: null,
    service: null,
    url: null,
    budget: null,
    location: null,
    deal_amount: null,
    comment: null,
    status: null,
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("Please enter your Name!"),
    mobile: Yup.string().required("Please enter your mobile number!"),
    url: Yup.string()
      .test("is-valid-url", "Please enter a valid URL!", (value) => {
        if (!value) return true;
        return /^(https?:\/\/)?([a-zA-Z0-9.-]+)\.([a-z]{2,})(\/.*)?$/.test(value);
      })
      .required("URL is required!"),
    status: Yup.string().required("Please select your status!"),
    budget: Yup.number()
      .typeError("Budget must be a number")
      .min(1, "Budget must be greater than 0")
      .required("Budget cannot be empty"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const { data, status } = await AddInquiry(values, projectInquiryId);
      if (status === 200) {
        resetForm();
        handleClose();
        refetch();
        toast.success(data?.message);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleKeyDown = (event, setFieldValue, values) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      const today = new Date().toLocaleDateString();
      setFieldValue('comment', values.comment + '\n\n' + today + '\n');
    }
  };

  const fetchUserList = async () => {
    try {
      setLoading(true);
      const { data, status } = await UserListDetail();
      if (status === 200) {
        const filteredUsers = data?.data?.filter(user =>
          !user.roles.some(role => role.name === "client")
        );
        const arrList = isArrayValid(filteredUsers)?.map((item, index) => ({
          role: item?.roles[0]?.name,
          number_key: index + 1,
          ...item
        }));
        setUserList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  return (
    <>
      <button className="btn btn-primary btn-sm white-space" onClick={handleShow} disabled={!hasPermissions(['inquiry'])}>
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
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <Form>
                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="name" className="form-label">
                      Name <span className="text-danger">*</span>
                    </label>
                    <Field type="text" id="name" name="name" className="form-control" placeholder="Enter name" />
                    <ErrorMessage name="name" component="small" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="mobile" className="form-label">
                      Mobile <span className="text-danger">*</span>
                    </label>
                    <PhoneInputBox
                      value='mobile'
                      onChange={(value, data, event, formattedValue) => setFieldValue("mobile", formattedValue)}
                    />
                    <ErrorMessage name="mobile" component="small" className="text-danger" />
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="how_did_you_hear" className="form-label">
                      How did you hear
                    </label>
                    <Field type="text" id="how_did_you_hear" name="how_did_you_hear" className="form-control" placeholder="Enter text" />
                    <ErrorMessage name="how_did_you_hear" component="small" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <Field type="email" id="email" name="email" className="form-control" placeholder="Enter email" />
                    <ErrorMessage name="email" component="small" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="address" className="form-label">
                      Address
                    </label>
                    <Field type="text" id="address" name="address" className="form-control" placeholder="Enter address" />
                    <ErrorMessage name="address" component="small" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="postcode" className="form-label">
                      Postcode
                    </label>
                    <Field type="text" id="postcode" name="postcode" className="form-control" placeholder="Enter postcode" />
                    <ErrorMessage name="postcode" component="small" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="location" className="form-label">
                      Location
                    </label>
                    <Field type="text" id="location" name="location" className="form-control" placeholder="Enter location" />
                    <ErrorMessage name="location" component="small" className="text-danger" />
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
                      component="small"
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
                    <ErrorMessage name="service" component="small" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="url" className="form-label">
                      URL <span className="text-danger">*</span>
                    </label>
                    <Field type="text" id="url" name="url" className="form-control" placeholder="Enter url" />
                    <ErrorMessage name="url" component="small" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <label htmlFor="budget" className="form-label">
                      Budget <span className="text-danger">*</span>
                    </label>
                    <Field type="text" id="budget" name="budget" className="form-control" placeholder="Enter budget" />
                    <ErrorMessage name="budget" component="small" className="text-danger" />
                  </Col>
                  <Col md={6}>
                    <label htmlFor="deal-amount" className="form-label"> Deal Amount </label>
                    <Field type="text" id="deal-amount" name="deal_amount" className="form-control" placeholder="Enter deal amount" />
                    <ErrorMessage name="deal_amount" component="small" className="text-danger" />
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={6}>
                    <div className="mb-3 form-group">
                      <label htmlFor="message" className="form-label"> Message </label>
                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        className="form-control"
                        placeholder="Enter message"
                        rows="3"
                      />
                      <ErrorMessage name="message" component="small" className="text-danger" />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3 form-group">
                      <label className="form-label">Status <span className="text-danger">*</span></label>
                      <SearchSelect
                        options={statusList || ""}
                        getOptionLabel={(opt) => opt.label}
                        getOptionValue={(opt) => opt.value}
                        placeholder="Select Status..."
                        styles={customStyles}
                        onChange={(obj) => setFieldValue("status", obj?.value || null)}
                        value={statusList?.find((el) => el.value === values.status) || null}
                      />
                      <ErrorMessage name="status" component="small" className="text-danger" />
                    </div>
                  </Col>
                  {/* <Col md={6}>
                    <div className="mb-3 form-group text-capitalize">
                      <label className="form-label">Handled by</label>
                      <SearchSelect
                        options={userList || ""}
                        getOptionLabel={(opt) => opt.first_name + ' ' + opt.last_name}
                        getOptionValue={(opt) => opt.id}
                        placeholder="Select User..."
                        onChange={(obj) => setFieldValue("user", obj?.id || null)}
                        value={userList?.find((el) => el.id === values.user) || null}
                        isLoading={loading}
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3 form-group">
                      <label className="form-label">Next follow up</label>
                      <div className='daterangepicker-block coupon-datepicker'>
                        <DatePicker
                          highlightToday={false}
                          value={values?.created_at || ''}
                          name="created_at"
                          placeholder="Next date"
                          onChange={(date) => setFieldValue("created_at", date ? date?.toString() : '')}
                          showTimePicker
                          plugins={[
                            <TimePicker
                              position="bottom"
                              hStep={1}
                              mStep={1}
                              sStep={1}
                            />,
                          ]}
                          format="YYYY-MM-DD HH:mm:ss"
                        />
                      </div>
                    </div>
                  </Col> */}
                </Row>

                <Row className="mb-3">
                  <Col>
                    <label htmlFor="comment" className="form-label">
                      Comment <span className="text-muted">(Press Enter to add today's date) (If Shift + Enter then start new line )</span>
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
                    {/* <ErrorMessage name="comment" component="small" className="text-danger" /> */}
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
