import React, { useEffect } from "react";
import { SAVE_LOGIN, USER_TYPE } from "../../redux/constants/actionTypes";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authStorage } from "../../helper/auth";
import { Spinner } from "react-bootstrap";
import { userLogin, userRegister } from "../../services/user";
import { toast } from "react-toastify";
import { errorToast, isObjectUndefined, redirectToDomain } from "../../helper";

const ClientSignup = () => {
  const location = useLocation();
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const search = new URLSearchParams(location.search);
  const info = search.get('info');
  const { islogged = false } = useSelector((state) => state?.user);

  useEffect(() => {
    if (info !== '' || info !== undefined || info !== null) {
      const decript = JSON.parse(atob(info));
      handleClientLogin(decript)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, info])

  const domainName = window.location.hostname;
  const handleClientLogin = async (info) => {
    if (islogged) {
      dispatch({ type: SAVE_LOGIN, token: null, userPermissions: null, role: null, redirectPId: null });
      authStorage.deleteAuthDetails();
      localStorage.clear();
    }
    try {
      if (!isObjectUndefined(info)) {
        const formData = new FormData();
        formData.append('first_name', info?.first_name);
        formData.append('last_name', info?.last_name);
        formData.append('phone', info?.phone);
        formData.append('phone_code', info?.phone_code);
        formData.append('email', info?.email);
        formData.append('password', info?.password);
        var { data } = await userRegister(formData);
        if (data?.status === true) {
          toast.success(data?.message);
          localStorage.setItem('signup_email', btoa(info?.email));
          localStorage.setItem('signup_new', true);
          let payload = {
            email: info?.email,
            password: info?.password,
          };
          var { data } = await userLogin(payload);
          if (info?.user_type && info?.plan_type) {
            localStorage.setItem('plan_type', info?.plan_type);
            localStorage.setItem('user_type', info?.user_type);
            dispatch({ type: USER_TYPE, payload: info?.user_type });
          }
          const d = new Date();
          d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
          document.cookie = `tokenDMCockpit=${data?.data?.token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
          authStorage.setAuthDetails(data.data.token);
          dispatch({ type: SAVE_LOGIN, token: data?.data?.token, userPermissions: data?.data?.userPermissions, role: data.data.userRoles[0], redirectPId: data?.data?.redirectPId });
          // navigate(`/edit-profile`);
          navigate(`/welcome-dm-cockpit?src=${info?.src ?? ''}&offer=${info?.offer ?? ''}&userType=${info?.userType ?? ''}&path_name=${info?.path_name ?? ''}`);
        }
      }
    } catch (error) {
      
      errorToast(error);
      redirectToDomain(domainName);
    }
  }
  return (
    <div className='default-page'><Spinner animation="border" /></div>
  );
};

export default ClientSignup;
