import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { SetNeWPassword } from '../../services/user';
import LogoSvg from '../../components/logo';
import { Spinner } from 'react-bootstrap';
import { errorToast, useToggle } from '../../helper';
import { SAVE_LOGIN } from '../../redux/constants/actionTypes';
import { useDispatch } from 'react-redux';
import { authStorage } from '../../helper/auth';
import { useFormik } from "formik";
import * as Yup from "yup";

export default function SetNewPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);
  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const user_info = search.get('user_info');
  const [userData, setUserData] = useState("");

  useEffect(() => {
    if (user_info !== '' || user_info !== undefined || user_info !== null) {
      if (user_info) {
        const decript = JSON.parse(atob(user_info));
        setUserData(decript);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user_info])

  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    initialValues: {
      user_id: "",
      password: "",
      password_confirmation: "",
    },
    validationSchema: Yup.object({
      password: Yup.string().min(6, "Minimum 6 characters").max(16, "Maximum 16 characters").required("Please enter your valid password."),
      password_confirmation: Yup.string().oneOf([Yup.ref("password"), null], "Passwords does not match").required("Please enter your valid  confirm Password."),
    }),
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        const apiData = new FormData();
        apiData.append("user_id", btoa(userData?.userId));
        apiData.append("password", formData?.password);
        apiData.append("password_confirmation", formData?.password_confirmation);
        var { data, status } = await SetNeWPassword(apiData);
        if (status === 200) {
          toast.success(data?.message);
          localStorage.setItem('user_id', userData?.userId);
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${data?.data?.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(data?.data?.token);
          setTimeout(() => {
            dispatch({ type: SAVE_LOGIN, token: data?.data?.token, userPermissions: data?.data?.userPermissions, role: data?.data?.userRoles[0], redirectPId: data?.data?.redirectPId });
          }, 500);
          if (userData?.directPayment === true) {
            localStorage.setItem('signup_new', true);
            localStorage.setItem('payment_info', userData?.directPayment)
          }
          navigate(`/projects-dashboard`);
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
      <div className="auth-body-bg">
        <div className="wrapper-page">
          <div className="card">
            <div className="card-body">
              <div className="logo-title">
                <div className="mb-3">
                  <Link to="/" className="logo" title="DM Cockpit">
                    <LogoSvg />
                  </Link>
                </div>
                <h5>Set New Password</h5>
              </div>
              <form className="form-horizontal mt-4" onSubmit={handleSubmit}>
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
                      Submit {isProcessing && <Spinner size='sm' className="ms-2" />}</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
