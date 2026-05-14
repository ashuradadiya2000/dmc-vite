import React, { useEffect, useMemo, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { ChecklistStore, GetProjectAssigned } from '../../../../services/agency-dashboard';
import DatePicker from 'react-multi-date-picker';
import AvatarImg from '../../../../assets/images/default-avatar.png';
import { errorToast, isArrayValid } from '../../../../helper';
import moment from 'moment';

const AddChecklistModal = ({ show, onHide, updateItem, fetchProjectChecklist }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [userData, setUserData] = useState([]);
  const [selectUser, setSelectUser] = useState('');
  const [toggleOpen, setToggleOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const { values, handleSubmit, handleChange, errors, touched, setErrors, handleReset, setFieldValue } = useFormik({
    initialValues: {
      project_id: updateItem?.id,
      task: "",
      user_id: "",
      start_date: "",
      due_date: "",
    },
    validationSchema: Yup.object({
      task: Yup.string().trim().required("Please enter your task."),
      user_id: Yup.string().trim().required("Please enter your user."),
      start_date: Yup.string().required("Please enter start date."),
      due_date: Yup.string().required("Please enter due date."),
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await ChecklistStore(formData);
        if (status === 200) {
          toast.success(data?.message);
          await fetchProjectChecklist();
          onHide();
          handleReset();
          setSelectUser('');
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });

  const handleClose = () => {
    onHide();
    document.body.click();
    setErrors({});
    handleReset();
    setFieldValue({});
    setSelectUser('');
  }

  const fetchProjectAssigned = async () => {
    setUserData([]);
    try {
      const { data, status } = await GetProjectAssigned(updateItem?.id);
      if (status === 200) {
        setUserData(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  }

  useEffect(() => {
    if (show) {
      fetchProjectAssigned();
    }
  }, [show]);

  const filteredUsers = useMemo(() => {
    if (!userData) return [];
    const regex = new RegExp(searchValue, "i");
    return userData.filter((item) => item?.first_name?.match(regex));
  }, [userData, searchValue]);

  const handleSelectCategory = (el) => {
    setFieldValue("user_id", el?.id || null)
    setSelectUser(el);
    setToggleOpen(false);
    setSearchValue("");
  };

  const handleClearSearch = () => {
    setSelectUser('');
    setFieldValue("user_id", '')
  };

  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal"
        show={show}
        onHide={handleClose}
        size={'md'}
        centered
        backdrop="static"
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">Add Checklist</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className='form-group'>
                <label className="form-label">Add Name</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter name"
                  name="task"
                  value={values?.task ?? ''}
                  onChange={handleChange}
                />
                {errors?.task && touched?.task && (
                  <small className="text-danger">{errors?.task}</small>
                )}
              </div>
              <div className='form-group '>
                <label className="form-label">Assign User</label>
                <div className="assign-user-dropdown-box">
                  <div className='searchbar-block'>
                    {selectUser ?
                      <div className="user-items form-control" onClick={() => setToggleOpen(!toggleOpen)}>
                        <div className="user-img">
                          <img src={selectUser?.profile_url || AvatarImg} alt={selectUser?.first_name} />
                        </div>
                        <div className="user-content">
                          <strong> {selectUser?.first_name} {selectUser?.last_name} </strong>
                          <span>{selectUser?.email}</span>
                        </div>
                        {filteredUsers?.length > 0 && <i className="ri-close-line" onClick={handleClearSearch}></i>}
                      </div> : <input
                        readOnly
                        className="form-control"
                        type="text"
                        placeholder="Select User"
                        name="user_id"
                        onClick={() => setToggleOpen(!toggleOpen)}
                      />}
                  </div>
                  {toggleOpen && (<div className='assign-user-dropdown'>
                    <div className='searchbar-block'>
                      <input
                        className="form-control"
                        type="search"
                        placeholder="Search User"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                      />
                    </div>
                    <div className='user-item-list'>
                      {filteredUsers?.length > 0 ? (
                        isArrayValid(filteredUsers)?.map((item, i) => (
                          <div className={`user-items ${selectUser?.id === item?.id ? 'active' : ''}`} key={item?.id || i} onClick={() => handleSelectCategory(item)} >
                            <div className="user-img">
                              <img src={item?.profile_url || AvatarImg} alt={item?.first_name || "User Avatar"} />
                            </div>
                            <div className="user-content">
                              <strong>
                                {item?.first_name} {item?.last_name}
                              </strong>
                              <span>{item?.email}</span>
                            </div>
                            {selectUser?.id === item?.id ? <i className="ri-check-double-line"></i> : <i className="ri-add-circle-fill"></i>}
                          </div>
                        ))
                      ) : (
                        <p className="text-muted">No users found.</p>
                      )}
                    </div>
                  </div>)}
                  {toggleOpen && (
                    <div
                      className="bg-overly"
                      onClick={() => {
                        setToggleOpen(false);
                      }}
                    ></div>
                  )}
                </div>
                {errors?.user_id && touched?.user_id && (
                  <small className="text-danger">{errors?.user_id}</small>
                )}
              </div>
              <div className='form-group'>
                <div className="row g-3">
                  <div className='col-md-6'>
                    <label className="form-label">start date</label>
                    <div className='daterangepicker-block coupon-datepicker'>
                      <DatePicker
                        highlightToday={false}
                        name="start_date"
                        // minDate={new Date(today.getFullYear(), today.getMonth(), today.getDate())}
                        maxDate={values?.due_date ? moment(values.due_date).toDate() : null}
                        selected={values?.start_date ? new Date(values.start_date) : null}
                        placeholder='Start date'
                        onChange={(date) => setFieldValue('start_date', date ? date.format("YYYY-MM-DD") : '')}
                      />
                    </div>
                    {errors?.start_date && touched?.start_date && (
                      <small className="text-danger">{errors?.start_date}</small>
                    )}
                  </div>
                  <div className='col-md-6'>
                    <label className="form-label">due date</label>
                    <div className='daterangepicker-block coupon-datepicker'>
                      <DatePicker
                        highlightToday={false}
                        name="due_date"
                        minDate={values?.start_date ? moment(values.start_date).toDate() : new Date()}
                        selected={values?.due_date ? new Date(values.due_date) : null}
                        placeholder='Due date'
                        onChange={(date) => setFieldValue('due_date', date ? date.format("YYYY-MM-DD") : '')}
                      />
                    </div>
                    {errors?.due_date && touched?.due_date && (
                      <small className="text-danger">{errors?.due_date}</small>
                    )}
                  </div>
                </div>
              </div>
              <div className="action-block">
                <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
                  Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
                </button>
              </div>
            </form>
          </div>

        </>
      </Modal>
    </>
  )
}

export default AddChecklistModal
