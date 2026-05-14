import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { userForgetPassword } from '../../services/user';
import LogoSvg from '../../components/logo';
import { Link, useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../helper';

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState({
    emailError: null,
  });
  const handleForgetPassword = async (e) => {
    e.preventDefault();
    var IsEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!IsEmail.test(email) || email === '' || email === null || email === undefined) {
      setError({
        ...error,
        emailError: 'Please enter your valid email.',
      });
      return;
    }
    try {
      setIsProcessing(true);
      const formData = new FormData();
      formData.append('email', email);
      const { data, status } = await userForgetPassword(formData);
      if (status === 200 && data.status) {
        toast.success(data?.message || 'We have email your password reset link!');
        setEmail(null);
        navigate('/login');
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      errorToast(error);
    }
  };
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
                <h5>Forgot password</h5>
              </div>
              <form className="form-horizontal mt-4" onSubmit={handleForgetPassword}>
                <div>
                  <div className="alert alert-info alert-dismissible"> Enter your <b className="mx-1">Email</b> and instructions will be sent to you! </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <input
                      className="form-control"
                      type="email"
                      required=""
                      placeholder="Email"
                      value={email ?? ''}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && error.emailError && (
                      <small className="text-danger">{error.emailError}</small>
                    )}
                  </div>
                </div>
                <div className="form-group text-center mt-3">
                  <div className="col-12">
                    <button className='btn btn-primary w-100' disabled={isProcessing} type="submit" >
                      Send Mail {isProcessing && <Spinner className="ms-2" size='sm' />}
                    </button>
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
