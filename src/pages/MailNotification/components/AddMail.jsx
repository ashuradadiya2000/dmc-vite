import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { AddMailData } from '../../../services/mail-notification';
import { useSelector } from 'react-redux';
import SearchSelect from '../../../components/select';
import { emailRegex, errorToast } from '../../../helper';

const AddMailModal = ({ fetchMailList, setShow }) => {
  const { userInfo } = useSelector((state) => state);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectSchedule, setSelectSchedule] = useState(null);
  const [addMail, setAddMail] = useState({
    email: null,
    mail_schedule: null,
    errors: null,
  });

  const handleAddMail = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (addMail?.email === '' || addMail?.email === null || addMail?.email === undefined) {
        error.email = 'Please fill in the email.';
      } else if (!emailRegex.test(addMail?.email)) {
        error.email = 'Please enter a valid email address.';
      }
      if (selectSchedule?.value === '' || selectSchedule?.value === null || selectSchedule?.value === undefined) {
        error.mail_schedule = 'Please fill this required field!';
      }
      setAddMail({ ...addMail, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('user_id', userInfo?.userInfo?.id);
        formData.append('email', addMail?.email);
        formData.append('mail_schedule', selectSchedule?.value);
        var { data, status } = await AddMailData(formData);
        if (status === 200) {
          await fetchMailList();
          toast.success(data?.message);
          setShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
    } catch (error) {
      errorToast(error);
    }
    setIsProcessing(false);
  };
  const handleChangeFields = (e) => {
    setAddMail({ ...addMail, [e.target.name]: e.target.value });
  };

  const scheduleType = [
    { value: 'weekly', label: "Weekly" },
    { value: 'monthly', label: "Monthly" }
  ]
  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddMail}>
          <div className="mb-3 form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={addMail?.email ?? ''}
              onChange={handleChangeFields}
              name="email"
            />
            {addMail?.errors && <small className="text-danger">{addMail?.errors?.email}</small>}
          </div>
          <div className="mb-3 form-group">
            <label htmlFor="note" className="form-label">Schedule Type</label>
            <SearchSelect
              options={scheduleType || ""}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.label}
              onChange={(obj) => {
                setSelectSchedule(obj);
              }}
              value={selectSchedule ?? ''}
              placeholder="Select Report day"
            />
            {addMail?.errors && <small className="text-danger">{addMail?.errors?.mail_schedule}</small>}
          </div>
          <div className="action-btn text-end">
            <button style={{ minWidth: '78px' }} className={isProcessing ? 'btn btn-primary disabled btn-sm' : 'btn btn-primary btn-sm'} type="submit" >
              {isProcessing ? (
                <>
                  Submit
                  <Spinner
                    animation="border"
                    style={{ width: '20px', height: '20px' }}
                    className="ms-2"
                  />
                </>
              ) : (
                'Submit'
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddMailModal;
