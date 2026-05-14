import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { AddExternalNote } from '../../../../../services/seo';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../../../../helper';

const AddLink = ({ FetchExternalDetails, linkId }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setErrors } = useFormik({
    initialValues: {
      note: "",
    },
    validationSchema: Yup.object({
      note: Yup.string().min(2, "Mininum 2 characters").required("Please enter your Anchor.")
    }),
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddExternalNote(linkId, formData);
        if (status === 200) {
          document.body.click();
          handleReset();
          await FetchExternalDetails();
          toast.success(data?.message);
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        document.body.click();
         
        errorToast(error);
      }
    }
  });

  const handleClose = () => {
    document.body.click();
    setErrors({});
  }

  return (
    <div className="modal-body">
      <h6>Add link</h6>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <textarea
            className="form-control"
            type="text"
            placeholder="You can add your Lorem Ipsum notes here"
            name="note"
            value={values?.note}
            onChange={handleChange}
            rows="5"
          ></textarea>
          {errors?.note && touched?.note && (
            <small className="text-danger">{errors?.note}</small>
          )}
        </div>
        <div className="action-btn">
          <button className='btn btn-primary btn-sm min-w-100 me-2' disabled={isProcessing} type="submit" onClick={handleSubmit}>
            Add {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
          <button className="btn btn-secondary btn-sm min-w-100" type="button" onClick={handleClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default AddLink
