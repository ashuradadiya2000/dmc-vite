import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';

const AutoNumberModal = ({ handleAutoNumberClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        label: "",
        formatnumber:"",
        startingnumber:"",
        suffix:"",
        markpublic: false,
        updaterecords: false,
        showtooltip: false,
      },
      validationSchema: Yup.object({
        label: Yup.string().trim().required("Please enter your label."),
        startingnumber: Yup.string().trim().required("Please enter your number."),
      }),
      onSubmit: async (formData) => {
        try {
          // setIsProcessing(true);
          // const formData = new FormData();
          // formData.append("due_date", values.due_date);
          // formData.append("subject", values.subject);
          // formData.append("owner", values.owner);
          // formData.append("reminder", values.reminder);

          // const { data, status } = await StoreBillings(formData);

          // if (status === 200 || status === 201) {
          //   toast.success(data?.message);
          //   handleAutoNumberClose();
          //   handleReset();
          // }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });

  return (
    <div className='modal-body p-4'>
      <h4>Auto-Number Properties</h4>
      <div className='row'>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Field Label <Mandatory/></label>
            <input
              className="form-control"
              type="text"
              placeholder="Auto-number 1"
              name="label"
              value={values?.label}
              onChange={handleChange}
            />
            {errors?.label && touched?.label && (
              <small className="text-danger">{errors?.label}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Auto-Number Format</label>
            <input
              className="form-control"
              type="text"
              placeholder="Auto-number 1"
              name="formatnumber"
              value={values?.formatnumber}
              onChange={handleChange}
            />
            {errors?.formatnumber && touched?.formatnumber && (
              <small className="text-danger">{errors?.formatnumber}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label mb-0">Starting Number <Mandatory/></label>
            <label className='sub-label'>Prefix</label>
            <input
              className="form-control"
              type="text"
              placeholder="Auto-number 1"
              name="startingnumber"
              value={values?.startingnumber}
              onChange={handleChange}
            />
            {errors?.startingnumber && touched?.startingnumber && (
              <small className="text-danger">{errors?.startingnumber}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Suffix</label>
            <input
              className="form-control mb-2"
              type="text"
              placeholder="Auto-number 1"
              name="suffix"
              value={values?.suffix}
              onChange={handleChange}
            />
            <label className='sub-label'>Preview: 1</label>
            {errors?.suffix && touched?.suffix && (
              <small className="text-danger">{errors?.suffix}</small>
            )}
          </div>
        </div>
      </div>
      <div className="form-group mb-4">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="markpublic"
            name="markpublic"
            checked={values?.markpublic}
            onChange={handleChange}
          />
          <label className="form-check-label" for="markpublic">Mark as Public</label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="updaterecords"
            name="updaterecords"
            checked={values?.updaterecords}
            onChange={handleChange}
          />
          <label className="form-check-label" for="updaterecords">Also update existing records</label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="showtooltip"
            name="showtooltip"
            checked={values?.showtooltip}
            onChange={handleChange}
          />
          <label className="form-check-label" for="showtooltip">Show Tooltip</label>
        </div>
      </div>
      <div className="form-group text-end">
        <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleAutoNumberClose}>Cancel</button>
        <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit} ><i className="ri-add-line align-middle font-size-18"></i> Done {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default AutoNumberModal