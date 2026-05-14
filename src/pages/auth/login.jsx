import React, { useEffect, useRef } from 'react';
import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearLoginData } from '../../redux/actions/userAction';
import { LOGIN_ERROR, SAVE_LOGIN } from '../../redux/constants/actionTypes';
import { toast } from 'react-toastify';
import LogoSvg from '../../components/logo';
import { googleLoginUser } from '../../services/common';
import { useGoogleLogin } from '@react-oauth/google';
import { Spinner } from 'react-bootstrap';
import { authStorage } from '../../helper/auth';
import { userLogin } from '../../services/user';
import { useFormik } from "formik";
import * as Yup from "yup";
import { emailRegex, errorToast, useToggle } from '../../helper';

export default function Login() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [check, setCheck] = useState(localStorage.getItem("rememberMe") === "true");
  const [passwordType, setPasswordType] = useToggle(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  const dispatch = useDispatch();

  const { values, handleSubmit, handleChange, errors, touched } = useFormik({
    enableReinitialize: true,
    initialValues: {
      rememberMe: check,
      email: check ? localStorage.getItem("email") && atob(localStorage.getItem("email")) : "",
      password: check ? localStorage.getItem("password") && atob(localStorage.getItem("password")) : "",
    },

    validationSchema: Yup.object({
      email: Yup.string().trim().required("Please enter your valid email.").email("Invalid email format").matches(emailRegex, "Invalid email address"),
      password: Yup.string().min(6, "Minimum 6 characters").max(16, "Maximum 16 characters").required("Enter at least 6 characters (letters, numbers, or both).")
    }),

    onSubmit: async payload => {
      try {
        setCheck(values?.rememberMe);
        setLoading(true);
        var { data, status } = await userLogin(payload);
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
          if (data?.data?.redirectPId) {
            navigate(`/project/${btoa(data?.data?.redirectPId)}/client-dashboard`);
          } else if (data?.userRoles[0] === 'manager' && data?.data?.userPermissions?.includes('manager_dashboard')) {
            navigate('/manager-dashboard');
          } else {
            navigate('/projects-dashboard');
          }
        } else {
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

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setGoogleLoading(true);
        const { data, status } = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        if (status === 200) {
          const formData = new FormData();
          formData.append('first_name', data?.given_name ?? '');
          formData.append('last_name', data?.family_name ?? '');
          formData.append('email', data?.email);
          formData.append('google_id', data?.sub);
          var { data: rdata } = await googleLoginUser(formData);
          toast.success(rdata?.message);
          if (rdata?.data?.isNewUser === true) {
            localStorage.setItem('isNewUser', rdata?.data?.isNewUser);
            localStorage.setItem('signup_email', btoa(data?.email));
            localStorage.setItem('plan_type', 3);
            localStorage.setItem('user_type', 'agency');
            localStorage.setItem('signup_new', true);
          }
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${rdata?.data?.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(rdata?.data?.token);
          dispatch({
            type: SAVE_LOGIN,
            token: rdata?.data?.token,
            userPermissions: rdata?.data?.userPermissions,
            role: rdata?.data?.userRoles[0],
            redirectPId: rdata?.data?.redirectPId
          });
          if (rdata?.data?.userRoles[0] === 'manager' && rdata?.data?.userPermissions?.includes('manager_dashboard')) {
            navigate('/manager-dashboard');
          } else {
            navigate('/projects-dashboard');
          }
        }
        setGoogleLoading(false);
      } catch (error) {
        setGoogleLoading(false);
        if (error?.response?.data?.existUser) {
          navigate(`/accept-invitation/${error?.response?.data?.email}`)
        }
        errorToast(error);
      }
    },
  });
  const domainName = window.location.hostname;
  return (
    <>
      <div className='login-page-wrapper'>
        <div className='row height-full g-4 g-xxl-5'>
          <div className='col-lg-6 order-2 order-lg-1 align-self-center'>
            <div className='auth-form-block'>
              <div className='p-lg-4'>
                <h3>Sign in</h3>
                <div className='create-account-link'>
                  New user? <Link target='_blank' to={`${domainName === 'online.dmcockpit.com' ? 'https://www.dmcockpit.com' : 'https://test.dmcockpit.com'}/plans-and-pricing-agency#plan-section`}>Create an account</Link>
                </div>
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
                    <label htmlFor="email">Email address</label>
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
                        <label htmlFor="password">Password</label>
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
                    <div className='forget-link'>
                      <Link to="/forget-password" target='_blank'><small>Forgot Password?</small></Link>
                    </div>
                    <button className='btn btn-primary rounded-lg' style={{ minWidth: '200px' }} disabled={loading} type="submit">
                      Sign In {loading && <Spinner className="ms-2" size='sm' />}
                    </button>
                  </div>
                </form>
                <div className="or-text mb-3">
                  <span>or</span>
                </div>
                <div className="btn-group-block text-center">
                  <button className="btn btn-white w-100" onClick={() => googleLogin()} disabled={googleLoading}>
                    <img src={require('../../assets/images/google_icon.png')} alt="Google" /> Sign in
                    with Google {googleLoading && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div>
                <span className="bottom-link">
                  Protected by reCAPTCHA and subject to the <Link to='https://www.dmcockpit.com/privacy-policy' target='_blank'> DMCockpit Privacy Policy</Link> and <Link to='https://www.dmcockpit.com/terms-and-conditions' target='_blank'>Terms of Service.</Link>
                </span>
              </div>
            </div>
          </div>
          <div className='col-lg-6 align-self-center order-1 order-lg-2'>
            <div className='auth-content-block'>
              <div className="logo-title">
                <Link to="/" className="logo" title="DM Cockpit">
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
