import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { emailRegex, errorToast, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';

const AddContactRoles = ({ handleContactModalClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        name: "",
        account_name: "",
        email: "",
        role: "",
      },
      validationSchema: Yup.object({
        name: Yup.string().trim().required("Please enter your name."),
        account_name: Yup.string().trim().required("Please enter your account name."),
        email: Yup.string().trim().required("Please enter your valid email.").email("Invalid email format").matches(emailRegex, "Invalid email address"),
        role: Yup.string().trim().required("Please enter your role."),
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
          //   handleContactModalClose();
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
      <div className="form-group mb-3">
        <label className="form-label">Contact Name <Mandatory/></label>
        <input
          className="form-control"
          type="text"
          placeholder="Enter contact person name"
          name="name"
          value={values?.name}
          onChange={handleChange}
        />
        {errors?.name && touched?.name && (
          <small className="text-danger">{errors?.name}</small>
        )}
      </div>
      <div className="form-group mb-3">
        <label className="form-label">Account Name <Mandatory/></label>
        <input
          className="form-control"
          type="text"
          placeholder="Enter account name"
          name="account_name"
          value={values?.account_name}
          onChange={handleChange}
        />
        {errors?.account_name && touched?.account_name && (
          <small className="text-danger">{errors?.account_name}</small>
        )}
      </div>
      <div className="form-group mb-3">
        <label className="form-label">Email <Mandatory/></label>
        <input
          className="form-control"
          type="text"
          placeholder="Enter contact person email"
          name="email"
          value={values?.email}
          onChange={handleChange}
        />
        {errors?.email && touched?.email && (
          <small className="text-danger">{errors?.email}</small>
        )}
      </div>
      <div className="form-group mb-3">
        <label className="form-label">Role Name <Mandatory/></label>
        <input
          className="form-control"
          type="text"
          placeholder="Enter role name"
          name="role"
          value={values?.role}
          onChange={handleChange}
        />
        {errors?.role && touched?.role && (
          <small className="text-danger">{errors?.role}</small>
        )}
      </div>
      <div className="form-group text-end">
        <button className='btn btn-sm btn-danger rounded-2 min-100 me-2' onClick={handleContactModalClose}>Cancel</button>
        <button
          className="btn-primary btn btn-sm rounded-2 gap-2"
          disabled={isProcessing}
          onClick={handleSubmit}
        >Add Contact {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default AddContactRoles