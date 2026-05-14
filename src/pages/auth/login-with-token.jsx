import React, { useEffect } from "react";
import { DEMO_LOGIN, SAVE_LOGIN } from "../../redux/constants/actionTypes";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authStorage } from "../../helper/auth";

const LoginWithToken = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  let { token, userRoles, userPermissions } = useParams();

  useEffect(() => {
    dispatch({ type: DEMO_LOGIN, payload: { demo: false } })
    const d = new Date();
    d.setTime(d.getTime() + (1 * 24 * 60 * 60 * 1000));
    document.cookie = `tokenDMCockpit=${token};expires=${d.toUTCString()};domain=.dmcockpit.com;path=/;`;
    authStorage.setAuthDetails(token);
    dispatch({ type: SAVE_LOGIN, token: token, userPermissions: userPermissions, role: userRoles });
    navigate('/projects-dashboard');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  return (
    <div className='default-page'></div>
  );
};

export default LoginWithToken;
