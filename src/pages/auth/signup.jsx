import React, { useEffect } from 'react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { userLogin, userRegister } from '../../services/user';
import { DESTROY_SESSION, SAVE_LOGIN } from '../../redux/constants/actionTypes';
import LogoSvg from '../../components/logo';
import { Spinner } from 'react-bootstrap';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { googleLoginUser } from '../../services/common';
import { authStorage } from '../../helper/auth';
import { useFormik } from "formik";
import * as Yup from "yup";
import { emailRegex, errorToast, useToggle } from '../../helper';
import PhoneInput from 'react-phone-input-2';

export default function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);
  const [check, setCheck] = useState(null);
  const [passwordType, setPasswordType] = useToggle(false);
  const [alreadyEmail, setAlreadyEmail] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [countryData, setCountryData] = useState('');
  const { values, handleSubmit, handleChange, errors, touched, setFieldValue } = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      phone_code: "",
      password: "",
    },
    validationSchema: Yup.object({
      first_name: Yup.string().min(2, "Mininum 2 characters").required("Please enter your Firstname."),
      last_name: Yup.string().min(2, "Mininum 2 characters").required("Please enter your Lastname."),
      email: Yup.string().trim().required("Please enter your valid email.").email("Invalid email format").matches(emailRegex, "Invalid email address"),
      phone: Yup.string().required("Please enter your phone number."),
      password: Yup.string().min(6, "Minimum 6 characters").max(16, "Maximum 16 characters").required("Enter at least 6 characters (letters, numbers, or both).")
    }),
    onSubmit: async formData => {
      dispatch({ type: DESTROY_SESSION });
      authStorage.deleteAuthDetails();
      localStorage.clear();
      try {
        const phoneWithoutCode = formData?.phone?.replace(/^\+\d+\s/, '');
        const phoneValue = phoneWithoutCode?.replace(/\D/g, "");
        const updatedFormData = { ...formData, phone: phoneValue };
        setIsProcessing(true);
        var { data, status } = await userRegister(updatedFormData);
        if (status === 200) {
          toast.success(data?.message);
          localStorage.setItem('signup_email', btoa(values?.email));
          localStorage.setItem('signup_new', true);
          let payload = {
            email: values?.email?.toLowerCase()?.trim(),
            password: values?.password?.trim(),
          };
          var { data: rdata } = await userLogin(payload);
          authStorage.setAuthDetails(rdata.data.token);
          dispatch({ type: SAVE_LOGIN, token: rdata?.data?.token, userPermissions: rdata?.data?.userPermissions, role: rdata?.data?.userRoles[0], redirectPId: rdata?.data?.redirectPId });
          navigate('/edit-profile');
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${rdata.data.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        setAlreadyEmail(error?.response?.data?.message);
        errorToast(error);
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
          formData.append('first_name', data?.given_name);
          formData.append('last_name', data?.family_name);
          formData.append('email', data?.email);
          formData.append('google_id', data?.sub);
          var { data: rdata } = await googleLoginUser(formData);
          toast.success(rdata?.message);
          if (rdata?.data?.isNewUser === true) {
            localStorage.setItem('isNewUser', rdata?.data?.isNewUser);
            localStorage.setItem('signup_email', btoa(data?.email));
          }
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${rdata?.data?.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(rdata?.data?.token);
          setTimeout(() => {
            dispatch({ type: SAVE_LOGIN, token: rdata?.data?.token, userPermissions: rdata?.data?.userPermissions, role: rdata?.data?.userRoles[0], redirectPId: rdata?.data?.redirectPId });
            navigate('/projects-dashboard');
          }, 300);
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

  const getGeoInfo = async () => {
    try {
      const { data, status } = await axios.get('https://ipapi.co/json/');
      if (status === 200) {
        setCountryData(data?.country_code.toLowerCase());
      }
    } catch (error) {
      
    }
  };

  useEffect(() => {
    getGeoInfo()
  }, []);
  return (
    <>
      <div className="auth-body-bg signup-form">
        <div className="wrapper-page">
          <div className="card">
            <div className="card-body">
              <div className="logo-title">
                <div className="mb-3">
                  <Link to="/" className="logo" title="DM Cockpit">
                    <LogoSvg />
                  </Link>
                </div>
                <h5>Sign Up</h5>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row g-md-3">
                  <div className='form-group mb-3 col-md-6'>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="First Name"
                      name="first_name"
                      value={values?.first_name}
                      onChange={handleChange}
                    />
                    {errors?.first_name && touched?.first_name && (
                      <small className="text-danger">{errors?.first_name}</small>
                    )}
                  </div>
                  <div className='form-group mb-3 col-md-6'>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Last Name"
                      name="last_name"
                      value={values?.last_name}
                      onChange={handleChange}
                    />
                    {errors?.last_name && touched?.last_name && (
                      <small className="text-danger">{errors?.last_name}</small>
                    )}
                  </div>
                </div>
                <div className='form-group mb-3'>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Email"
                    name="email"
                    value={values?.email}
                    onChange={handleChange}
                  />
                  {errors?.email && touched?.email && (
                    <small className="text-danger">{errors?.email}</small>
                  )}
                  <small className="text-danger">{alreadyEmail}</small>
                </div>
                <div className='form-group mb-3'>
                  <PhoneInput
                    enableSearch={true}
                    searchPlaceholder="Search"
                    searchNotFound="No results found"
                    placeholder='Phone number'
                    country={countryData}
                    name="phone"
                    countryCodeEditable={false}
                    value={values?.phone}
                    onChange={(value, data, event, formattedValue) => {
                      setFieldValue('phone', formattedValue);
                      setFieldValue('phone_code', data?.dialCode);
                    }}
                  />
                  {errors?.phone && touched?.phone && (
                    <small className="text-danger">{errors?.phone}</small>
                  )}
                </div>
                <div className='form-group mb-3'>
                  <div className="input-group">
                    <input
                      className="form-control"
                      type={passwordType ? 'text' : 'password'}
                      placeholder="Password"
                      name="password"
                      value={values?.password}
                      onChange={handleChange}
                    // maxLength={16}
                    />
                    <span className="eye-icons input-group-text" onClick={setPasswordType}>
                      {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                    </span>
                  </div>
                  {errors?.password && touched?.password && (
                    <small className="text-danger">{errors?.password}</small>
                  )}
                </div>
                <div className="form-group">
                  <div className="checkbox checkbox-primary signup-check-link">
                    <input
                      id="checkbox-signup"
                      type="checkbox"
                      checked={check}
                      onChange={(e) => setCheck(e.target.checked)}
                    />
                    <label htmlFor="checkbox-signup" className="text-color">
                      By signing up, I accept the <Link to='https://www.dmcockpit.com/terms-and-conditions' target='_blank'>Terms & Conditions</Link>.
                    </label>
                  </div>
                </div>
                <div className="form-group text-center mt-4">
                  <button className='btn btn-primary w-100' type="submit" disabled={isProcessing || !check}>
                    Start Free Trial {isProcessing && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div>
                <div className="or-text">
                  <span>OR</span>
                </div>
              </form>
              <div className="btn-group-block text-center">
                <button className="btn btn-white" onClick={() => googleLogin()} disabled={googleLoading}>
                  <img src={require('../../assets/images/google_icon.png')} alt="Google" />
                  Sign up with Google {googleLoading && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
              <div className="form-group mt-3 mb-0">
                <div className="col-sm-12 text-center">
                  <NavLink to="/login" className="text-white">
                    Already have account?
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
