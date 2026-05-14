import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import { MailDataShow, UpdateMailData } from '../../../services/mail-notification';
import SearchSelect from '../../../components/select';
import { emailRegex, errorToast } from '../../../helper';

const UpdateMailModal = ({ fetchMailList, setUpdateShow, itemId }) => {
  const { userInfo } = useSelector((state) => state);
  const { token } = useSelector((state) => state?.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectSchedule, setSelectSchedule] = useState(null);
  const [updateMail, setUpdateMail] = useState({
    email: null,
    mail_schedule: null,
    errors: null,
  });
  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await MailDataShow(itemId);
      if (status === 200) {
        setUpdateMail(data?.data);
        var obj = scheduleType?.find((el) => el?.value === data?.data?.mail_schedule);
        setSelectSchedule(obj)
      }
    } catch (error) {
      
    }
  };

  const handleUpdateMail = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (updateMail?.email === '' || updateMail?.email === null || updateMail?.email === undefined) {
        error.email = 'Please fill in the email.';
      } else if (!emailRegex.test(updateMail?.email)) {
        error.email = 'Please enter a valid email address.';
      }
      if (selectSchedule?.value === '' || selectSchedule?.value === null || selectSchedule?.value === undefined) {
        error.mail_schedule = 'Please fill this required field!';
      }
      setUpdateMail({ ...updateMail, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('user_id', userInfo?.userInfo?.id);
        formData.append('email', updateMail?.email);
        formData.append('mail_schedule', selectSchedule?.value);
        var { data, status } = await UpdateMailData(itemId, formData);
        if (status === 200) {
          await fetchMailList();
          toast.success(data?.message);
          setUpdateShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      
      setUpdateShow(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setUpdateMail({ ...updateMail, [e.target.name]: e.target.value });
  };
  const scheduleType = [
    { value: 'weekly', label: "Weekly" },
    { value: 'monthly', label: "Monthly" }
  ]
  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleUpdateMail}>
          <div className="mb-3 form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={updateMail?.email ?? ''}
              onChange={handleChangeFields}
              name="email"
            />
            {updateMail?.errors && (
              <small className="text-danger">{updateMail?.errors?.email}</small>
            )}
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
            {updateMail?.errors && (
              <small className="text-danger">{updateMail?.errors?.mail_schedule}</small>
            )}
          </div>
          <div className="action-btn text-end">
            <button
              style={{ minWidth: '78px' }}
              className={
                isProcessing ? 'btn btn-primary disabled btn-sm' : 'btn btn-primary btn-sm'
              }
              type="submit"
            >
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

export default UpdateMailModal;
