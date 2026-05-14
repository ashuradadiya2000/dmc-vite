import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authStorage } from "../../helper/auth";
import { clearLoginData } from "../../redux/actions/userAction";
import { userLogout } from "../../services/user";
import { Spinner } from "react-bootstrap";
import { errorToast, redirectToDomain } from "../../helper";
import { toast } from "react-toastify";

const LogoutWithToken = () => {
  const dispatch = useDispatch();
  let { token } = useParams();

  useEffect(() => {
    if (token) {
      setTimeout(() => {
        handleLogout(token);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const domainName = window.location.hostname;

  const handleLogout = async (token) => {
    dispatch(clearLoginData(token));
    let keysToKeep = ['cookie-expires', 'persist:root'];
    let allKeys = Object.keys(localStorage);
    let keysToRemove = allKeys?.filter(key => !keysToKeep.includes(key));
    keysToRemove.forEach(function (key) {
      localStorage.removeItem(key);
    });
    try {
      if(token){
        const { data, status } = await userLogout();
        if (status === 200) {
          toast.success(data?.message || 'Logout successfully');
          authStorage.deleteAuthDetails(token);
          document.cookie = `tokenDMCockpit=null;expires=Thu, 01 Jan 1970 00:00:01 GMT;domain=.dmcockpit.com;path=/;`;
          redirectToDomain(domainName);
        }
      }
    } catch (error) {
      redirectToDomain(domainName);
      errorToast(error);
    }
  };
  return (
    <div className='default-page'><Spinner animation="border" /></div>
  );
};

export default LogoutWithToken;
