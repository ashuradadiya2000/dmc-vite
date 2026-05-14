import React, { useEffect, useState } from "react";
import { Modal, Row, Col, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { ProjectInquiryDetails, ProjectInquiryUpdate } from "../../../../services/crm";
import { emailRegex, errorToast, isArrayValid, isValidHttpUrl } from "../../../../helper";
import SearchSelect from "../../../../components/select";
import { useSelector } from "react-redux";
import PhoneInputBox from "../../../../components/phone-number";
import DatePicker from "react-multi-date-picker";
import { UserListDetail } from "../../../../services/user-management";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

const UpdateInquiryModal = ({ fetchInquiryList, itemId, handleClose }) => {
  const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const [projectInquiryItem, setProjectInquiryItem] = useState('');
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState({});
  const [selectStatus, setSelectStatus] = useState("");
  const [userList, setUserList] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(false);
  const [selectUser, setSelectUser] = useState("");
  const [date, setDate] = useState(null);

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
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchProjectInquiry();
    fetchUserList();
  }, [itemId]);

  const fetchProjectInquiry = async () => {
    try {
      const { data, status } = await ProjectInquiryDetails(itemId);
      if (status === 200) {
        setProjectInquiryItem(data?.data);
        if (data?.data?.mobile) {
          setContact({
            mobile: data?.data?.mobile,
          })
        }
        const selectedLabel = statusList?.find(option => option.value === data?.data?.status);
        setSelectStatus(selectedLabel);
      }
    } catch (error) {
       
      errorToast(error);
    }
  };
  const isEmpty = (value) => value === '' || value === null || value === undefined;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let error = {};
      if (isEmpty(projectInquiryItem?.name)) {
        error.name = 'Name is required';
      }
      if (isEmpty(contact?.mobile) || contact?.mobile?.trim() === "" || contact?.mobile === "+ " || contact?.mobile === "+") {
        error.mobile = 'Mobile number is required';
      }

      if (!isEmpty(projectInquiryItem?.url)) {
        if (!isValidHttpUrl(projectInquiryItem?.url)) {
          error.url = 'Please enter a valid URL';
        }
      }
      // if (isEmpty(projectInquiryItem?.deal_amount)) {
      //   error.deal_amount = 'Please fill this required field!';
      // }
      if(projectInquiryItem?.email){
        if (!emailRegex.test(projectInquiryItem?.email)) {
          error.email = 'Please enter a valid email address.';
        }
      }
      // if (isEmpty(projectInquiryItem?.comment)) {
      //   error.comment = 'Please fill this required field!';
      // }
      setProjectInquiryItem({ ...projectInquiryItem, errors: error });
      setLoading(true);
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('name', projectInquiryItem?.name ?? '');
        formData.append('mobile', contact?.mobile ?? '');
        formData.append('how_did_you_hear', projectInquiryItem?.how_did_you_hear ?? '');
        formData.append('email', projectInquiryItem?.email ?? '');
        formData.append('address', projectInquiryItem?.address ?? '');
        formData.append('postcode', projectInquiryItem?.postcode ?? '');
        formData.append('location', projectInquiryItem?.location ?? '');
        formData.append('company_name', projectInquiryItem?.company_name ?? '');
        formData.append('service', projectInquiryItem?.service ?? '');
        formData.append('comment', projectInquiryItem?.comment ?? '');
        formData.append('url', projectInquiryItem?.url ?? '');
        formData.append('budget', projectInquiryItem?.budget ?? '');
        formData.append('message', projectInquiryItem?.message ?? '');
        formData.append('status', selectStatus?.value ?? '');
        var { data, status } = await ProjectInquiryUpdate(itemId, formData);
        if (status === 200) {
          await fetchInquiryList();
          toast.success(data?.message);
          handleClose();
        }
      }
      setLoading(false);
    } catch (error) {
      
      setLoading(false);
      errorToast(error);
    }
  };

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

  const fetchUserList = async () => {
    try {
      setLoadingTeam(true);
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
      setLoadingTeam(false);
    } catch (error) {
      setLoadingTeam(false);
      errorToast(error);
    }
  };

  // console.log("date", date?.toString());
  const handleDateTimeChange = (value) => {
    setDate(value);
  };
  return (
    <>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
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
                {projectInquiryItem?.errors && (
                  <small className="text-danger">{projectInquiryItem?.errors?.email}</small>
                )}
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
            {/* <Col md={6}>
              <div className="mb-3 form-group text-capitalize">
                <label className="form-label">Handled by</label>
                <SearchSelect
                  options={userList || ""}
                  getOptionLabel={(opt) => opt.first_name + ' ' + opt.last_name}
                  getOptionValue={(opt) => opt.id}
                  placeholder="Select User..."
                  onChange={(obj) => {
                    setSelectUser(obj);
                  }}
                  value={selectUser ?? ''}
                  isLoading={loadingTeam}
                />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3 form-group">
                <label className="form-label">Next follow up</label>
                <div className='daterangepicker-block coupon-datepicker'>
                  <DatePicker
                    value={date}
                    placeholder='Select date & Time'
                    onChange={handleDateTimeChange}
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
            <Col md={12}>
            {/* <span className="text-danger">*</span>  */}
              <div className="mb-3 form-group">
                <label className="form-label">Comment <span className="text-muted">(Press Enter to add today's date) (If Shift + Enter then start new line )</span></label>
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
        </form>
      </Modal.Body>
    </>
  );
};

export default UpdateInquiryModal;
