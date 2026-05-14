import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';

const MultiLineModal = ({ handleMultiLineClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        label: "",
        type: "textsmall",
        required: false,
        showtooltip: false,
      },
      validationSchema: Yup.object({
        label: Yup.string().trim().required("Please enter your label."),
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
          //   handleMultiLineClose();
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
      <h4>Multi-Line Properties</h4>
      <div className='row'>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">First Label <Mandatory/></label>
            <input
              className="form-control"
              type="text"
              placeholder="Multi-line"
              name="label"
              value={values?.label}
              onChange={handleChange}
            />
            {errors?.label && touched?.label && (
              <small className="text-danger">{errors?.label}</small>
            )}
          </div>
        </div>
      </div>
      <div className="form-group mb-4">
        <label className="form-label">Type</label>
        <div className='radio-group-block'>
          <div className="form-check">
            <input className="form-check-input" type="radio" name="type" id="textsmall" value="textsmall" checked={values?.type === "textsmall"} onChange={handleChange} />
            <label className="form-check-label" for="textsmall">Plain Text Small</label>
          </div>
          <div className="form-check">
            <input className="form-check-input" type="radio" name="type" id="textlarge" value="textlarge" checked={values?.type === "textlarge"} onChange={handleChange} />
            <label className="form-check-label" for="textlarge">Plain Text Large</label>
          </div>
          <div className="form-check">
            <input className="form-check-input" type="radio" name="type" id="richtext" value="richtext" checked={values?.type === "richtext"} onChange={handleChange} />
            <label className="form-check-label" for="richtext">Rich Text</label>
          </div>
        </div>
        <div className='type-notes mt-3'>
          <p>Character Limit: 2000</p>
          <ul>
            <li>(Remaining fields count in small type: 9/10)</li>
            <li>(Remaining rich text fields: 1/2)</li>
          </ul>
        </div>
      </div>
      <div className="form-group mb-4">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="required"
            name="required"
            checked={values?.required}
            onChange={handleChange}
          />
          <label className="form-check-label" for="required">Required</label>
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
        <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleMultiLineClose}>Cancel</button>
        <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit} ><i className="ri-add-line align-middle font-size-18"></i> Done {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default MultiLineModal