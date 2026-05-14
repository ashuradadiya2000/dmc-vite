import React, { useState } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap'
import FormInput from '../../../../components/form-input'
import { useToggle } from '../../../../helper';

const ChangePassword = () => {
  const [passwordResetDetails, setPasswordResetDetails] = useState({
    newpassword: null,
    confirmpassword: null,
  });
  const [newPasswordError, setNewPasswordError] = useState(null);
  const [confirmPasswordError, setconfirmPasswordError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);
  const isValid = () => {
    var valid = true;
    if (!passwordResetDetails['newpassword']) {
      valid = false;
      setNewPasswordError('Please fill this required field !');
    } else {
      setNewPasswordError(null);
    }
    if (passwordResetDetails['newpassword'] !== passwordResetDetails['confirmpassword']) {
      valid = false;
      setconfirmPasswordError('confirmation password does not match.');
    } else {
      setconfirmPasswordError(null);
    }
    if (!passwordResetDetails['confirmpassword']) {
      valid = false;
      setconfirmPasswordError('Please fill this required field !');
    } else {
      setNewPasswordError(null);
    }
    return valid;
  };

  const handlePasswordResetSubmit = async (event) => {
    event.preventDefault();
    try {
      if (isValid()) {
        setPasswordResetDetails('');
      }
    } catch (error) {
    }
  };

  const handleChangePassword = (e) => {
    setPasswordResetDetails({ ...passwordResetDetails, [e.target.name]: e.target.value });
  };

  return (
    <div className="password-account-block">
      <form id="change-password-form" className="change-password-block">
        <h5 className="mb-4">Change Your Password</h5>
        <Row>
          <Col xs={12}>
            <FormInput
              label="New Password"
              type={passwordType ? 'text' : 'password'}
              id="newpassword"
              placeholder="Enter new password"
              name="newpassword"
              value={passwordResetDetails?.newpassword ?? ''}
              onChange={handleChangePassword}
              error={
                <>
                  {newPasswordError && (
                    <small className="text-danger">{newPasswordError}</small>
                  )}
                </>
              }
              passwordeyes={
                <span className="eye-icons input-group-text" onClick={setPasswordType}>
                  {passwordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                </span>
              }
              isInvalid={Boolean(newPasswordError)}
            />
          </Col>
          <Col xs={12}>
            <FormInput
              label="Confirm Password"
              type={confirmPasswordType ? 'text' : 'password'}
              id="confirmpassword"
              placeholder="Enter confirm password"
              name="confirmpassword"
              value={passwordResetDetails?.confirmpassword ?? ''}
              onChange={handleChangePassword}
              isInvalid={Boolean(confirmPasswordError)}
              error={
                <>
                  {confirmPasswordError && (
                    <small className="text-danger">{confirmPasswordError}</small>
                  )}
                </>
              }
              passwordeyes={
                <span className="eye-icons input-group-text" onClick={setConfirmPasswordType}>
                  {confirmPasswordType ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
                </span>
              }
            />
          </Col>
        </Row>
      </form>
      <div className="text-end">
        <button className='btn btn-primary btn-sm min-100' disabled={isProcessing } onClick={(e) => handlePasswordResetSubmit(e)}>
          Save {isProcessing && <Spinner size='sm' className="ms-2" />}
        </button>
      </div>
    </div>
  )
}

export default ChangePassword
