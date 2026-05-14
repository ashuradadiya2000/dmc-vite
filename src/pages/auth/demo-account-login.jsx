import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authStorage } from "../../helper/auth";
import { DESTROY_SESSION } from "../../redux/constants/actionTypes";

const DemoAccountLogin = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const demo_account = search.get('demo_account');

  useEffect(() => {
    dispatch({ type: DESTROY_SESSION });
    localStorage.clear();
    dispatch({ type: 'DEMO_LOGIN', payload: { demo: Boolean(demo_account) } })
    authStorage.deleteAuthDetails();
    document.cookie = `tokenDMCockpit=null;expires=Thu, 01 Jan 1970 00:00:01 GMT;domain=.dmcockpit.com;path=/;`;
    navigate("/demo/projects-dashboard")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo_account])

  return (
    <div className='default-page'></div>
  );
};

export default DemoAccountLogin;
