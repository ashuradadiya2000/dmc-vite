import React, { useState } from 'react';
import { acceptInvitation } from '../../services/user';
import { toast } from 'react-toastify';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import LogoSvg from '../../components/logo';
import { SAVE_LOGIN } from '../../redux/constants/actionTypes';
import { Spinner } from 'react-bootstrap';
import { authStorage } from '../../helper/auth';
import { errorToast, useToggle } from '../../helper';

const AcceptInvitation = () => {
  const [passwordReset, setPasswordReset] = useState({
    newpassword: null,
    confirmpassword: null,
  });
  const [newPasswordError, setNewPasswordError] = useState(null);
  const [confirmPasswordError, setconfirmPasswordError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  let { email } = useParams();
  const dispatch = useDispatch();
  const { islogged = false } = useSelector((state) => state?.user);

  const isValid = () => {
    var valid = true;
    if (!passwordReset['newpassword']) {
      valid = false;
      setNewPasswordError('Please fill this required field !');
    } else {
      setNewPasswordError(null);
    }
    if (passwordReset['newpassword'] !== passwordReset['confirmpassword']) {
      valid = false;
      setconfirmPasswordError('confirmation password does not match.');
    } else {
      setconfirmPasswordError(null);
    }
    if (!passwordReset['confirmpassword']) {
      valid = false;
      setconfirmPasswordError('Please fill this required field !');
    } else {
      setNewPasswordError(null);
    }
    return valid;
  };
  const handleAcceptUserInvition = async (event) => {
    if (islogged) {
      dispatch({ type: SAVE_LOGIN, token: null, userPermissions: null, role: null, redirectPId: null });
      authStorage.deleteAuthDetails();
      localStorage.clear();
    }
    event.preventDefault();
    try {
      setLoading(true);
      if (isValid()) {
        const formData = new FormData();
        formData.append('email', email);
        if (passwordReset?.newpassword) {
          formData.append('password', passwordReset?.newpassword);
        }
        if (passwordReset?.confirmpassword) {
          formData.append('password_confirmation', passwordReset?.confirmpassword);
        }
        const { data, status } = await acceptInvitation(formData);
        if (status === 200) {
          toast.success(data?.message);
          authStorage.setAuthDetails(data?.data?.token)
          setTimeout(() => {
            dispatch({ type: SAVE_LOGIN, token: data?.data?.token, userPermissions: data?.data?.userPermissions, role: data?.data?.userRoles[0], redirectPId: data?.data?.redirectPId });
            navigate('/projects-dashboard');
          }, 500);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };

  const handleChangePassword = (e) => {
    setPasswordReset({ ...passwordReset, [e.target.name]: e.target.value });
  };

  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);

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
                <h5>Accept Invitation</h5>
              </div>
              <form onSubmit={handleAcceptUserInvition} className="form-horizontal">
                <div className="form-group mb-3">
                  <div className="input-group">
                    <input
                      className="form-control"
                      label="New Password"
                      type={passwordType ? 'text' : 'password'}
                      id="newpassword"
                      placeholder="Enter new password"
                      name="newpassword"
                      value={passwordReset?.newpassword ?? ''}
                      onChange={handleChangePassword}
                    />
                    <span className="eye-icons input-group-text" onClick={setPasswordType}>
                      {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                    </span>
                  </div>
                  {newPasswordError && <small className="text-danger">{newPasswordError}</small>}
                </div>
                <div className="form-group mb-3">
                  <div className="input-group">
                    <input
                      className="form-control"
                      label="Confirm Password"
                      type={confirmPasswordType ? 'text' : 'password'}
                      id="confirmpassword"
                      placeholder="Enter confirm password"
                      name="confirmpassword"
                      value={passwordReset?.confirmpassword ?? ''}
                      onChange={handleChangePassword}
                    />
                    <span className="eye-icons input-group-text" onClick={setConfirmPasswordType}>
                      {confirmPasswordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                    </span>
                  </div>
                  {confirmPasswordError && (
                    <small className="text-danger"> {confirmPasswordError} </small>
                  )}
                </div>
                <div className="form-group text-center pt-3">
                  <button className='btn btn-primary w-100' disabled={loading} type="submit" >
                    Save {loading && <Spinner className="ms-2" size='sm' />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AcceptInvitation;
