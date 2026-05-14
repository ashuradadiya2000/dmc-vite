import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useFormik } from "formik";
import * as Yup from "yup";
import { useParams } from 'react-router-dom';
import { AddNotes } from '../../../../../../services/post-note';
import { errorToast } from '../../../../../../helper';

const AddNotesModal = ({ fetchNotesList, setShow }) => {
  const { id } = useParams();
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    initialValues: {
      project_id: atob(id),
      note: "",
      media_type: 'facebook'
    },
    validationSchema: Yup.object({
      note: Yup.string().required("Please enter your notes."),
      // media_type: Yup.string().required("Please enter your media type."),
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddNotes(formData);
        if (status === 200) {
          await fetchNotesList();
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
  return (
    <>
      <div className="modal-body">
        <div className="row">
          <div className='form-group mb-3 col-md-12'>
            <label className="form-label">Notes <span className="text-danger">*</span></label>
            <textarea
              className="form-control"
              type="text"
              placeholder="Please input your text here"
              name="note"
              value={values?.note}
              onChange={handleChange}
              rows="5"
            ></textarea>
            {errors?.note && touched?.note && (
              <small className="text-danger">{errors?.note}</small>
            )}
          </div>
          {/* <div className='form-group mb-3 col-md-6'>
            <label className="form-label">Media Type</label>
            <input
              className="form-control"
              type="text"
              placeholder="Enter media type"
              value='facebook'
              onChange={handleChange}
              disabled
              name="media_type"
              value={values?.media_type}
            />
            {errors?.media_type && touched?.media_type && (
              <small className="text-danger">{errors?.media_type}</small>
            )}
          </div> */}
        </div>
        <div className="form-group text-end">
          <button className='btn btn-secondary btn-sm' type="buttton" onClick={() => setShow(false)}> Cancel </button>
          <button className='btn btn-primary btn-sm ms-2' disabled={isProcessing} type="button" onClick={handleSubmit} >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
    </>
  );
};

export default AddNotesModal;
