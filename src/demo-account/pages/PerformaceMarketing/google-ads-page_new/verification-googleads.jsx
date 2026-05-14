import React, { useEffect } from 'react';
import { useLocation, useNavigate} from 'react-router-dom';
import { Spinner } from 'react-bootstrap';

const VerifyGoogleAds = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const google_access_code = search.get('code');
  const error_code = search.get('error');
  const state = search.get('state');
  const project_id = atob(localStorage.getItem('table_name'));
  const page_url = localStorage.getItem('page_url');

  useEffect(() => {
    if(google_access_code){
      navigate(`/demo/project/${btoa(project_id)}/google-ads?code=${google_access_code}&state=${state}&mode=show_cr&checkproject=1`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[google_access_code]);

  useEffect(() => {
    if(error_code){
      navigate(`/demo/project/${btoa(project_id)}/google-ads?&checkproject=1`);
      setTimeout(() => {
        navigate(window.location.pathname)
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[error_code]);
  
  return (
    <div className='default-page'><Spinner animation="border"/></div>
  )
}

export default VerifyGoogleAds
