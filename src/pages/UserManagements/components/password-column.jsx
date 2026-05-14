import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { GenerateNewUserPass } from '../../../services/user-management';
import { Spinner } from 'react-bootstrap';
import { errorToast, useToggle } from '../../../helper';
import { useFormik } from "formik";
import * as Yup from "yup";

const PasswordColumn = ({ setShowPassword, itemId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);

  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    initialValues: {
      password: "",
      password_confirmation: "",
    },
    validationSchema: Yup.object({
      password: Yup.string().min(6, "Minimum 6 characters").max(16, "Maximum 16 characters").required("Enter at least 6 characters (letters, numbers, or both)."),
      password_confirmation: Yup.string().oneOf([Yup.ref("password"), null], "Passwords does not match").required("Please enter your valid  confirm Password."),
    }),
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        const apiData = new FormData();
        apiData.append("password", formData?.password);
        apiData.append("password_confirmation", formData?.password);
        var { data, status } = await GenerateNewUserPass(itemId, apiData);
        if (status === 200) {
          toast.success(data?.message);
          setShowPassword(false);
        }
        setIsProcessing(false);
      } catch (error) {
         
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });

  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleSubmit}>
          <div>
            <div className="alert alert-info alert-dismissible flex-wrap">
              <b className="me-1">Password</b> must be at least 6 characters long
            </div>
          </div>
          <div className="form-group mb-3">
            <div className="col-12">
              <div className="input-group">
                <input
                  className="form-control"
                  type={passwordType ? 'text' : 'password'}
                  placeholder="Enter password"
                  name="password"
                  value={values?.password}
                  onChange={handleChange}
                />
                <span className="eye-icons input-group-text" onClick={setPasswordType}>
                  {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                </span>
              </div>
              {errors?.password && touched?.password && (
                <small className="text-danger">{errors?.password}</small>
              )}
            </div>
          </div>
          <div className="form-group mb-3">
            <div className="col-12">
              <div className="input-group">
                <input
                  className="form-control"
                  type={confirmPasswordType ? 'text' : 'password'}
                  placeholder="Enter confirm password"
                  name="password_confirmation"
                  value={values?.password_confirmation}
                  onChange={handleChange}
                />
                <span className="eye-icons input-group-text" onClick={setConfirmPasswordType}>
                  {confirmPasswordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                </span>
              </div>
              {errors?.password_confirmation && touched?.password_confirmation && (
                <small className="text-danger">{errors?.password_confirmation}</small>
              )}
            </div>
          </div>
          <div className="form-group text-center mt-3">
            <div className="col-12">
              <button className='btn btn-primary w-100' disabled={isProcessing} type="submit">
                Reset Password {isProcessing && <Spinner size='sm' className="ms-2" />}</button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default PasswordColumn
