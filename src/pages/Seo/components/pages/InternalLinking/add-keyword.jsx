import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { AddKeyword } from '../../../../../services/seo';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../../../../helper';

const AddKeywordModal = ({ FetchSeoDetails, linkId }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setErrors } = useFormik({
    initialValues: {
      keyword: "",
    },
    validationSchema: Yup.object({
      keyword: Yup.string().min(2, "Mininum 2 characters").required("Please enter your Anchor.")
    }),
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddKeyword(linkId, formData);
        if (status === 200) {
          document.body.click();
          handleReset();
          await FetchSeoDetails();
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
      <h6>Add Keywords</h6>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <textarea
            className="form-control"
            type="text"
            placeholder="Enter New Keyword...."
            name="keyword"
            value={values?.keyword}
            onChange={handleChange}
            rows="6"
          ></textarea>
          {errors?.keyword && touched?.keyword && (
            <small className="text-danger">{errors?.keyword}</small>
          )}
        </div>
        <div className="action-btn">
          <button className='btn btn-primary btn-sm min-w-100' type="submit" disabled={isProcessing} onClick={handleSubmit}>
            Add {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
          <button className="btn btn-secondary btn-sm min-w-100" type="button" onClick={handleClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default AddKeywordModal
