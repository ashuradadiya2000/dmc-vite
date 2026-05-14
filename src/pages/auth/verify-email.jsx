import React, { useEffect } from 'react';
import { userVerificationEmail } from '../../services/user';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { errorToast } from '../../helper';

const VerifyEmail = () => {
  const navigate = useNavigate();
  let { token } = useParams();
  const { islogged = false } = useSelector((state) => state?.user);

  const EmailVerification = async () => {
    try {
      const { data, status } = await userVerificationEmail(token);
      if (status === 200) {
        toast.success(data?.message);
        if (islogged) {
          setTimeout(() => {
            window.location.assign(window.location.origin);
          }, 2000);
          navigate('/edit-profile');
        } else {
          navigate('/login');
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };
  useEffect(() => {
    EmailVerification();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);
  return (
    <div className='default-page'></div>
  );
};

export default VerifyEmail;
