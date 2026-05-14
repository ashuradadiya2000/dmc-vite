import React, { useState } from "react";
import { toast } from 'react-toastify';
import { userPasswordReset } from "../../services/user";
import LogoSvg from "../../components/logo";
import { Link } from "react-router-dom";
import { errorToast } from "../../helper";

export default function UpdatePassword() {
  const [oldpassowrd, setOldpassowrd] = useState(null);
  const [newpassowrd, setNewpassowrd] = useState(null);
  const [confirmpassowrd, setConfirmpassowrd] = useState(null);
  const [oldPasswordError, setOldPasswordError] = useState(null);
  const [newPasswordError, setNewPasswordError] = useState(null);
  const [confirmPasswordError, setconfirmPasswordError] = useState(null);

  const isValid = () => {
    var valid = true;
    if (!oldpassowrd) {
      valid = false;
      setOldPasswordError('Please enter your valid password.');
    } else {
      setOldPasswordError(null)
    }
    if (!newpassowrd) {
      valid = false;
      setNewPasswordError('Please enter your valid password.');
    } else {
      setNewPasswordError(null)
    }
    if (newpassowrd !== confirmpassowrd) {
      valid = false;
      setconfirmPasswordError('confirmation password does not match.')
    } else {
      setconfirmPasswordError(null)
    }
    if (!confirmpassowrd) {
      valid = false;
      setconfirmPasswordError('Please enter your valid password.');
    } else {
      setNewPasswordError(null)
    }
    return valid
  }

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    try {
      if (isValid()) {
        const formData = new FormData();
        formData.append("old_password", oldpassowrd);
        formData.append("password", newpassowrd);
        formData.append("password_confirmation", confirmpassowrd);
        const { data, status } = await userPasswordReset(formData);
        if (status === 200) {
          toast.success(data?.message);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  return (
    <>
      <div className="auth-body-bg">
        <div className="wrapper-page">
          <div className="card">
            <div className="card-body">
              <div className='logo-title'>
                <div className="mb-3">
                  <Link to='/' className="logo" title="DM Cockpit"><LogoSvg /></Link>
                </div>
                <h5>Reset Password</h5>
              </div>
              <form
                className="form-horizontal mt-4"
                onSubmit={handleUpdatePassword}
              >
                <div>
                  <div className="alert alert-info alert-dismissible">
                    <b className="me-1">Password</b> must be at least 6 characters long
                  </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <input
                      className="form-control"
                      type="password"
                      placeholder="Old Password"
                      value={oldpassowrd ?? ''}
                      onChange={(e) => setOldpassowrd(e.target.value)}
                    />
                    {oldPasswordError && <small className="text-danger">{oldPasswordError}</small>}
                  </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <input
                      className="form-control"
                      type="password"
                      placeholder="New Password"
                      value={newpassowrd ?? ''}
                      onChange={(e) => setNewpassowrd(e.target.value)}
                    />
                    {newPasswordError && <small className="text-danger">{newPasswordError}</small>}
                  </div>
                </div>
                <div className="form-group mb-3">
                  <div className="col-12">
                    <input
                      className="form-control"
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmpassowrd ?? ''}
                      onChange={(e) => setConfirmpassowrd(e.target.value)}
                    />
                    {confirmPasswordError && <small className="text-danger">{confirmPasswordError}</small>}
                  </div>
                </div>
                <div className="form-group text-center mt-3">
                  <div className="col-12">
                    <button
                      className="btn btn-primary btn-block w-100"
                      type="submit"
                    >
                      Submit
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
