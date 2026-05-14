import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useFormik } from "formik";
import * as Yup from "yup";
import { AddCouponDetail } from '../../../services/coupon';
import DatePicker from "react-multi-date-picker";
import { errorToast } from '../../../helper';

const AddCouponModal = ({ fetchCouponList, setShow }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, setFieldValue } = useFormik({
    initialValues: {
      name: "",
      percent_off: "",
      redeem_by: ""
    },
    validationSchema: Yup.object({
      name: Yup.string().trim().min(2, "Mininum 2 characters").required("Please enter your Coupon name."),
      percent_off: Yup.string().required("Please enter your Discount."),
      redeem_by: Yup.string().required("Please enter your Date."),
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddCouponDetail(formData);
        if (status === 200) {
          await fetchCouponList();
          toast.success(data?.message);
          setShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
        setIsProcessing(false);
      } catch (error) {
         
        setIsProcessing(false);
        setShow(false);
        errorToast(error);
      }
    }
  });

  const handleKeyPress = (event) => {
    const regex = /[0-9a-zA-Z]/i;
    if (!regex.test(event.key)) {
      event.preventDefault();
    }
  };
  const today = new Date();
  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className='form-group mb-3'>
              <label className="form-label">Coupon Name</label>
              <input
                className="form-control"
                type="text"
                placeholder="Enter Name"
                name="name"
                value={values?.name?.toUpperCase()}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
              />
              {errors?.name && touched?.name && (
                <small className="text-danger">{errors?.name}</small>
              )}
            </div>
            <div className='form-group mb-3'>
              <label className="form-label">Coupon discount in percentage</label>
              <input
                className="form-control"
                type="number"
                placeholder="Enter Discount"
                name="percent_off"
                value={values?.percent_off}
                onChange={handleChange}
              />
              {errors?.percent_off && touched?.percent_off && (
                <small className="text-danger">{errors?.percent_off}</small>
              )}
            </div>
            <div className='form-group mb-3'>
              <label className="form-label">redeem by</label>
              <div className='daterangepicker-block coupon-datepicker'>
                <DatePicker
                  name="redeem_by"
                  minDate={new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)}
                  value={values?.redeem_by}
                  placeholder='Select date'
                  onChange={date => { setFieldValue('redeem_by', date.format("YYYY-MM-DD")) }}
                />
              </div>
              {errors?.redeem_by && touched?.redeem_by && (
                <small className="text-danger">{errors?.redeem_by}</small>
              )}
            </div>
          </div>
          <div className="form-group text-end">
            <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
              Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddCouponModal;
