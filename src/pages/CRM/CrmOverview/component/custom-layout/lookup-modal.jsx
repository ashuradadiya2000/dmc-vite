import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import SearchSelect from '../../../../../components/select';
import { LookupOptions, RoundingOptions } from '../../common-data';

const LookupModal = ({ handleLookupClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        label: "",
        leads: "",
        related: "",
        markpublic: false,
        required: false,
        showtooltip: false,
      },
      validationSchema: Yup.object({
        label: Yup.string().trim().required("Please enter your label."),
        related: Yup.string().trim().required("Please select your option."),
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
          //   handleLookupClose();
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
      <h4>Lookup Properties</h4>
      <div className='row'>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Field Label <Mandatory /></label>
            <input
              className="form-control"
              type="text"
              placeholder="Lookup 1"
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
            <label className="form-label">Lookup Module</label>
            <input
              className="form-control"
              type="number"
              placeholder="Leads"
              name="leads"
              value={values?.leads}
              onChange={handleChange}
            />
            {errors?.leads && touched?.leads && (
              <small className="text-danger">{errors?.leads}</small>
            )}
          </div>
        </div>
        <div className='col-md-7'>
          <div className="form-group mb-3">
            <label className="form-label">Related List Title <Mandatory /></label>
            <SearchSelect
              options={LookupOptions || []}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              onChange={(obj) => setFieldValue("related", obj?.value || null)}
              value={LookupOptions?.find((el) => el.value === values.related) || null}
              placeholder="Select..."
            />
            {errors?.related && touched?.related && (
              <small className="text-danger">{errors?.related}</small>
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
        <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleLookupClose}>Cancel</button>
        <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit} ><i className="ri-add-line align-middle font-size-18"></i> Done {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default LookupModal