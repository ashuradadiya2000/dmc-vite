import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import SearchSelect from '../../../../../components/select';
import { RoundingOptions } from '../../common-data';

const CurrencyModal = ({ handleCurrencyClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        label: "",
        digitsnumber: "",
        decimalnumber: "",
        rounding: "",
        markpublic: false,
        required: false,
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
          //   handleCurrencyClose();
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
      <h4>Currency Properties</h4>
      <div className='row'>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Field Label <Mandatory /></label>
            <input
              className="form-control"
              type="text"
              placeholder="Currency 1"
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
            <label className="form-label">Maximum digits allowed</label>
            <input
              className="form-control"
              type="number"
              placeholder="Auto-number 1"
              name="digitsnumber"
              value={values?.digitsnumber}
              onChange={handleChange}
            />
            {errors?.digitsnumber && touched?.digitsnumber && (
              <small className="text-danger">{errors?.digitsnumber}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Number of decimal places</label>
            <input
              className="form-control"
              type="number"
              placeholder="Auto-number 1"
              name="decimalnumber"
              value={values?.decimalnumber}
              onChange={handleChange}
            />
            {errors?.decimalnumber && touched?.decimalnumber && (
              <small className="text-danger">{errors?.decimalnumber}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Rounding Option</label>
            <SearchSelect
              options={RoundingOptions || []}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              onChange={(obj) => setFieldValue("rounding", obj?.value || null)}
              value={RoundingOptions?.find((el) => el.value === values.rounding) || null}
              placeholder="Select..."
            />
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
        <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleCurrencyClose}>Cancel</button>
        <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit} ><i className="ri-add-line align-middle font-size-18"></i> Done {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default CurrencyModal