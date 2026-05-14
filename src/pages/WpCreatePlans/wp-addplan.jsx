import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { WpAddPlanList } from '../../services/wp-subscription';
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form, Spinner } from 'react-bootstrap';
import { errorToast } from '../../helper';

const WpAddPlan = ({ WpGetSubscription, setShowAdd }) => {
  const [freeSubscription, setFreeSubscription] = useState('deactive');
  const [isProcessing, setIsProcessing] = useState(false);

  const validate = (values) => {
    const errors = {};
    if (freeSubscription !== 'active' && !values.price) {
      errors.price = "Please enter your price.";
    }

    return errors;
  };
  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    initialValues: {
      name: "",
      message_limit: "",
      price: "",
      user_limit: "",
      description: "",
      is_free: freeSubscription === 'active' ? 1 : 0,
    },
    validate,
    validationSchema: Yup.object({
      name: Yup.string().required("Please enter your Plan name."),
      message_limit: Yup.string().required("Please enter your message limit."),
      user_limit: Yup.string().required("Please enter your user limit."),
      description: Yup.string().required("Please enter your plan description."),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append('name', values?.name);
        formData.append('message_limit', values?.message_limit);
        formData.append('user_limit', values?.user_limit);
        formData.append('description', values?.description);
        formData.append('price', freeSubscription === 'active' ? 0 : values?.price);
        formData.append('is_free', freeSubscription === 'active' ? 1 : 0);
        setIsProcessing(true);
        var { data, status } = await WpAddPlanList(formData);
        if (status === 200) {
          await WpGetSubscription();
          toast.success(data?.message);
          setShowAdd(false);
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });
  const handleRadioChange = (e) => {
    setFreeSubscription(e.target.id);
  };
  return (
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
              value={values?.name ?? ""}
              onChange={handleChange}
              name="name"
            />
            {errors?.name && touched?.name && (
              <small className="text-danger">{errors?.name}</small>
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
              value={values?.message_limit?.replace(/[^0-9]/g, '') ?? ""}
              onChange={handleChange}
              name="message_limit"
            />
            {errors?.message_limit && touched?.message_limit && (
              <small className="text-danger">{errors?.message_limit}</small>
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
              value={values?.user_limit?.replace(/[^0-9]/g, '') ?? ""}
              onChange={handleChange}
              name="user_limit"
            />
            {errors?.user_limit && touched?.user_limit && (
              <small className="text-danger">{errors?.user_limit}</small>
            )}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="mb-3">
            <label className="form-label">Price {freeSubscription !== 'active' && <span className="text-danger">*</span>}</label>
            <div className="form-switch custom-switch">
              <input
                type="text"
                className="form-control"
                placeholder="Enter price"
                value={values?.price?.replace(/[^0-9]/g, '') ?? 0}
                onChange={handleChange}
                name="price"
                disabled={freeSubscription === 'active'}
              />
              {errors?.price && touched?.price && (
                <small className="text-danger">{errors?.price}</small>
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
                {/* <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="Status"
                  checked={freeSubscription ? true : false}
                  onChange={(e) => setFreeSubscription(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="Status">
                  {freeSubscription ? 'Active' : 'DeActive'}
                </label> */}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="mb-3">
            <label className="form-label" htmlFor="description"> Plan Description <span className="text-danger">*</span> </label>
            <textarea
              type="text"
              className="form-control"
              id="description"
              placeholder="Plan description"
              value={values?.description ?? ""}
              onChange={handleChange}
              name="description"
              rows="2"
            >
            </textarea>
            {errors?.description && touched?.description && (
              <small className="text-danger">{errors?.description}</small>
            )}
          </div>
        </div>
      </div>
      <div className="form-group text-end">
        <button className='btn btn-secondary btn-sm' type="buttton" onClick={() => setShowAdd(false)}> Cancel </button>
        <button className='btn btn-primary btn-sm ms-2' disabled={isProcessing} type="button" onClick={handleSubmit} >
          Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
        </button>
      </div>
    </div>
  )
}

export default WpAddPlan
