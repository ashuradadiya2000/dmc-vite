import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearLoginData } from '../../redux/actions/userAction';
import { LOGIN_ERROR, SAVE_LOGIN } from '../../redux/constants/actionTypes';
import { toast } from 'react-toastify';
import LogoSvg from '../../components/logo';
import { Spinner } from 'react-bootstrap';
import { authStorage } from '../../helper/auth';
import { userLoginCms } from '../../services/user';
import { useFormik } from "formik";
import * as Yup from "yup";
import { emailRegex, errorToast, useToggle } from '../../helper';

export default function LoginCms() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const [check, setCheck] = useState(localStorage.getItem("rememberMe") === "true");
  const [passwordType, setPasswordType] = useToggle(false);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  const dispatch = useDispatch();

  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    initialValues: {
      rememberMe: check,
      email: check ? localStorage.getItem("email") && atob(localStorage.getItem("email")) : "",
      password: check ? localStorage.getItem("password") && atob(localStorage.getItem("password")) : "",
    },

    validationSchema: Yup.object({
      email: Yup.string().trim().required("Please enter your valid email.").email("Invalid email format").matches(emailRegex, "Invalid email address"),
      password: Yup.string().min(6, "Minimum 6 characters").max(16, "Maximum 16 characters").required("Please enter your valid password.")
    }),

    onSubmit: async payload => {
      try {
        setCheck(values?.rememberMe);
        setLoading(true);
        var { data, status } = await userLoginCms(payload);
        if (status === 200) {
          if (values?.rememberMe && values?.email !== "" && values?.password !== "") {
            localStorage.setItem("rememberMe", values?.rememberMe)
            localStorage.setItem("email", values?.rememberMe ? btoa(values?.email) : "")
            localStorage.setItem("password", values?.rememberMe ? btoa(values?.password) : "")
          } else {
            localStorage.removeItem("rememberMe")
            localStorage.removeItem("email")
            localStorage.removeItem("password")
          }
          toast.success(data?.message || 'Login successfully!');
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${data.data.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(data.data.token);
          setTimeout(() => {
            dispatch({ type: SAVE_LOGIN, token: data?.data?.token, userPermissions: data?.data?.userPermissions, role: data?.data?.userRoles[0], redirectPId: data?.data?.redirectPId });
          }, 500);
        } else {
          navigate('/cms/blog');
          dispatch({ type: LOGIN_ERROR, data: 'login error' });
        }
        setLoading(false);
      } catch (error) {
        errorToast(error);
        setLoading(false);
        clearLoginData();
        dispatch({ type: LOGIN_ERROR, data: 'login error' });
      }
    }
  });

  return (
    <>
      <div className='login-page-wrapper'>
        <div className='row height-full g-4 g-xxl-5'>
          <div className='col-lg-6 order-2 order-lg-1 align-self-center'>
            <div className='auth-form-block'>
              <div className='p-lg-4'>
                <h3>Sign in</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-floating form-group">
                    <input
                      className="form-control"
                      type="email"
                      placeholder="Email address"
                      name="email"
                      value={values?.email}
                      onChange={handleChange}
                      ref={inputRef}
                      id="email"
                    />
                    {errors?.email && touched?.email && (
                      <small className="text-danger">{errors?.email}</small>
                    )}
                    <label for="email">Email address</label>
                  </div>
                  <div className='form-group'>
                    <div className="input-group">
                      <div className="form-floating">
                        <input
                          className="form-control"
                          type={passwordType ? 'text' : 'password'}
                          placeholder="Password"
                          name="password"
                          value={values?.password}
                          autoComplete="current-password"
                          onChange={handleChange}
                          id="password"
                        />
                        <label for="password">Password</label>
                      </div>
                      <span className="eye-icons input-group-text" onClick={setPasswordType}>
                        {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                      </span>
                    </div>
                    {errors?.password && touched?.password && (
                      <small className="text-danger">{errors?.password}</small>
                    )}
                  </div>
                  <div className="form-group text-center">
                    <button className='btn btn-primary rounded-lg' style={{ minWidth: '200px' }} disabled={loading} type="submit">
                      Sign In {loading && <Spinner className="ms-2" size='sm' />}
                    </button>
                  </div>
                </form>
                <span className="bottom-link">
                  Protected by reCAPTCHA and subject to the <Link to='https://www.dmcockpit.com/privacy-policy' target='_blank'> DMCockpit Privacy Policy</Link> and <Link to='https://www.dmcockpit.com/terms-and-conditions' target='_blank'>Terms of Service.</Link>
                </span>
              </div>
            </div>
          </div>
          <div className='col-lg-6 align-self-center order-1 order-lg-2'>
            <div className='auth-content-block'>
              <div className="logo-title">
                <Link to="/cms/login" className="logo" title="DM Cockpit">
                  <LogoSvg />
                </Link>
              </div>
              <h1>Welcome back! </h1>
              <h4>AI-powered success is<br className='d-none d-lg-block' /> just a login away!</h4>
              <div className='sort-dec'>
                Log in to track campaigns, monitor analytics,<br className='d-none d-lg-block' /> and let AI optimize your marketing strategy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
