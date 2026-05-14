import React from 'react'
import { googleLoginUser } from '../../services/common';
import { authStorage } from '../../helper/auth';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { SAVE_LOGIN, USER_TYPE } from '../../redux/constants/actionTypes';
import { useDispatch } from 'react-redux';
import { errorToast, isObjectUndefined, redirectToDomain } from '../../helper';
import { Spinner } from 'react-bootstrap';

const LoginWithGoogle = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const search = new URLSearchParams(location.search);
  const info = search.get('info');

  useEffect(() => {
    if (info !== '' || info !== undefined || info !== null) {
      const decript = JSON.parse(atob(info));
      googleLogin(decript)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, info])

  const domainName = window.location.hostname;
  const googleLogin = async (info) => {
    try {
      const formData = new FormData();
      if (!isObjectUndefined(info)) {
        formData.append('first_name', info?.first_name ?? '');
        formData.append('last_name', info?.last_name ?? '');
        formData.append('email', info?.email);
        formData.append('google_id', info?.google_id);
        var { data, status } = await googleLoginUser(formData);
        if (status === 200) {
          toast.success(data?.message);
          if (info?.initiated && data?.data?.isNewUser === true) {
            localStorage.setItem('isNewUser', data?.data?.isNewUser);
            localStorage.setItem('signup_email', btoa(info?.email));
            localStorage.setItem('signup_new', true);
          }
          if (info?.user_type && info?.plan_type) {
            localStorage.setItem('plan_type', info?.plan_type);
            localStorage.setItem('user_type', info?.user_type);
            dispatch({ type: USER_TYPE, payload: info?.user_type });
          }
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${data?.data?.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(data?.data?.token);
          dispatch({ type: SAVE_LOGIN, token: data?.data?.token, userPermissions: data?.data?.userPermissions, role: data?.data?.userRoles[0], redirectPId: data?.data?.redirectPId });
          navigate(`/projects-dashboard?src=${info?.src ?? ''}&offer=${info?.offer ?? ''}&userType=${info?.userType ?? ''}&path_name=${info?.path_name ?? ''}`);
        }
      }
    } catch (error) {
      redirectToDomain(domainName);

      errorToast(error);
    }
  };
  return (
    <div className='default-page'><Spinner animation="border" /></div>
  )
}

export default LoginWithGoogle