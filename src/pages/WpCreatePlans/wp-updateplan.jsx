import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Form, Spinner } from 'react-bootstrap';
import { WpAddPlanShow, WpUpdatePlanList } from '../../services/wp-subscription';
import { errorToast } from '../../helper';

const UpdatePlanModal = ({ WpGetSubscription, setUpdateShow, itemId }) => {
  const [freeSubscription, setFreeSubscription] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [updateValues, setUpdateValues] = useState({});
  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await WpAddPlanShow(itemId);
      if (status === 200) {
        setUpdateValues(data?.data);
        setFreeSubscription(data?.data?.is_free == 0 ? 'deactive' : 'active')
      }
    } catch (error) {
    }
  };

  const handleUpdateNotes = async () => {
    try {
      setIsProcessing(true);
      let error = {};
      if (!updateValues?.name) {
        error.name = 'Please enter your Plan name.';
      }
      if (!updateValues?.message_limit) {
        error.message_limit = 'Please enter your message limit.';
      }
      if (!updateValues?.user_limit) {
        error.user_limit = 'Please enter your user limit.';
      }
      if (!updateValues?.description) {
        error.description = 'Please enter your plan description.';
      }
      if (freeSubscription !== 'active' && !updateValues?.price) {
        error.price = 'Please enter your price.';
      }
      setUpdateValues({ ...updateValues, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('name', updateValues?.name);
        formData.append('user_limit', updateValues?.user_limit);
        formData.append('message_limit', updateValues?.message_limit);
        formData.append('description', updateValues?.description);
        formData.append('price', freeSubscription === 'active' ? 0 : updateValues?.price);
        formData.append('is_free', freeSubscription === 'active' ? 1 : 0);
        var { data, status } = await WpUpdatePlanList(itemId, formData);
        if (status === 200) {
          await WpGetSubscription();
          toast.success(data?.message);
          setUpdateShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      errorToast(error);
    }
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    const newValue = (name === 'user_limit' || name === 'message_limit') ? value.replace(/[^0-9]/g, '') : value;
    setUpdateValues(prevValues => ({
      ...prevValues,
      [name]: newValue
    }));
  };
  const handleRadioChange = (e) => {
    setFreeSubscription(e.target.id);
  };
  return (
    <>
      <div className="modal-body">
        <div className='row'>
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="name">
                Plan Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Plan Name"
                value={updateValues.name ?? ""}
                onChange={handleChangeFields}
                name="name"
              />
              {updateValues?.errors && (
                <small className="text-danger">{updateValues?.errors?.name}</small>
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="message_limit">
                Message Limit <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="message_limit"
                placeholder="Message Limit"
                value={updateValues.message_limit ?? ""}
                onChange={handleChangeFields}
                name="message_limit"
              />
              {updateValues?.errors && (
                <small className="text-danger">{updateValues?.errors?.message_limit}</small>
              )}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label" htmlFor="name">
                User Limit <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="user_limit"
                placeholder="User Limit"
                value={updateValues.user_limit ?? ""}
                onChange={handleChangeFields}
                name="user_limit"
              />
              {updateValues?.errors && (
                <small className="text-danger">{updateValues?.errors?.user_limit}</small>
              )}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label">Price{freeSubscription !== 'active' && <span className="text-danger">*</span>}</label>
              <div className="form-switch custom-switch">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter price"
                  value={updateValues?.price ? String(updateValues.price).replace(/[^0-9]/g, '') : '0'}
                  onChange={handleChangeFields}
                  name="price"
                  disabled={freeSubscription === 'active'}
                />
                {updateValues?.errors && (
                  <small className="text-danger">{updateValues?.errors?.price}</small>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="mb-3">
              <div className='wp-status-item'>
                <label className="form-label">Is Free</label>
                <div className="m-0">
                  <Form.Check
                    inline
                    label="Active"
                    name="group1"
                    type="radio"
                    id="active"
                    checked={freeSubscription === 'active'}
                    onChange={handleRadioChange}
                  />
                  <Form.Check
                    inline
                    name="group1"
                    label="DeActive"
                    type="radio"
                    id="deactive"
                    checked={freeSubscription === 'deactive'}
                    onChange={handleRadioChange}
                  />
                </div>
              </div>
              {/* <div className='wp-status-item'>
                <label className="form-label">Free Plan</label>
                <div className="form-switch custom-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="Status"
                    checked={freeSubscription ? true : false}
                    onChange={(e) => setFreeSubscription(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="Status">
                    {freeSubscription ? 'Active' : 'DeActive'}
                  </label>
                </div>
              </div> */}
            </div>
          </div>
          <div className="col-lg-12">
            <div className="mb-3">
              <label className="form-label" htmlFor="description">Plan Description <span className="text-danger">*</span> </label>
              <textarea
                type="text"
                className="form-control"
                id="description"
                placeholder="Plan description"
                value={updateValues?.description ?? ""}
                onChange={handleChangeFields}
                name="description"
                rows="2"
              >
              </textarea>
              {updateValues?.errors && (
                <small className="text-danger">{updateValues?.errors?.description}</small>
              )}
            </div>
          </div>
        </div>
        <div className="form-group text-end">
          <button className='btn btn-secondary btn-sm' type="buttton" onClick={() => setUpdateShow(false)}> Cancel </button>
          <button className='btn btn-primary btn-sm ms-2' disabled={isProcessing} type="button" onClick={handleUpdateNotes} >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
    </>
  );
};

export default UpdatePlanModal;
