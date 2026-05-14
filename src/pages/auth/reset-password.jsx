import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { PasswordReset } from '../../services/user';
import LogoSvg from '../../components/logo';
import { Modal, Spinner } from 'react-bootstrap';
import { useToggle } from '../../helper';
import { useSelector } from 'react-redux';
import { authStorage } from '../../helper/auth';
import Login from './login';

export default function ResetPassword() {
  let { token, email } = useParams();
  const { user } = useSelector((state) => state);
  const islogged = authStorage.authToken && user.islogged;
  const navigate = useNavigate();
  const [newpassowrd, setNewpassowrd] = useState(null);
  const [confirmpassowrd, setConfirmpassowrd] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [confirmPassowrdError, setConfirmPassowrdError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const isValid = () => {
    var valid = true;
    if (!newpassowrd) {
      valid = false;
      setPasswordError('Please enter your valid password.');
    } else {
      setPasswordError(null);
    }
    if (newpassowrd !== confirmpassowrd) {
      valid = false;
      setConfirmPassowrdError('confirmation password does not match.');
    } else {
      setConfirmPassowrdError(null);
    }
    if (!confirmpassowrd) {
      valid = false;
      setConfirmPassowrdError('Please enter your valid password.');
    } else {
      setPasswordError(null);
    }
    return valid;
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      if (isValid()) {
        const formData = new FormData();
        formData.append('token', token);
        formData.append('email', email);
        formData.append('password', newpassowrd);
        formData.append('password_confirmation', confirmpassowrd);
        const { data, status } = await PasswordReset(formData);
        if (status === 200 && data.status) {
          toast.success(data?.message || 'Password reset successfully!');
          navigate('/login');
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      toast.error(error?.response?.data?.error || 'Something Went Wrong Try Again!');
    }
  };

  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);
  const [connectShow, setConnectShow] = useState(false);
  const handleConnectClose = () => setConnectShow(false);

  useEffect(() => {
    if (islogged) {
      setConnectShow(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [islogged]);
  return (
    <>
      {islogged && connectShow === false ? <Login /> : <div className="auth-body-bg">
        <div className="wrapper-page">
          <div className="card">
            <div className="card-body">
              <div className="logo-title">
                <div className="mb-3">
                  <Link to="/" className="logo" title="surch">
                    <LogoSvg />
                  </Link>
                </div>
                <h5>Reset Password</h5>
              </div>
              <form className="form-horizontal mt-4" onSubmit={handleResetPassword}>
                <div>
                  <div className="alert alert-info alert-dismissible">
                    <b className="me-1">Password</b> must be at least 6 characters long
                  </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <div className="input-group">
                      <input
                        className="form-control"
                        type={passwordType ? 'text' : 'password'}
                        placeholder="New Password"
                        value={newpassowrd ?? ''}
                        onChange={(e) => setNewpassowrd(e.target.value)}
                      />
                      <span className="eye-icons input-group-text" onClick={setPasswordType}>
                        {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                      </span>
                    </div>
                    {passwordError && <small className="text-danger">{passwordError}</small>}
                  </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <div className="input-group">
                      <input
                        className="form-control"
                        type={confirmPasswordType ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        value={confirmpassowrd ?? ''}
                        onChange={(e) => setConfirmpassowrd(e.target.value)}
                      />
                      <span className="eye-icons input-group-text" onClick={setConfirmPasswordType}>
                        {confirmPasswordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                      </span>
                    </div>
                    {confirmPassowrdError && (
                      <small className="text-danger">{confirmPassowrdError}</small>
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
      </div>}
      <Modal show={connectShow} onHide={handleConnectClose} keyboard={false} backdrop="static" size='md' centered className='connect-admin-modal' backdropClassName="backdrop-overly-email">
        <div className='modal-body'>
          <button type="button" className="btn-close" onClick={handleConnectClose}></button>
          <h6 className='mb-2'>Your reset password link has expired.</h6>
          <h6 className='mb-2'>Please request a new password reset.</h6>
          <div className='pt-4'>
            <button className='btn btn-sm btn-danger min-100' onClick={handleConnectClose}>Close</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
