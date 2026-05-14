import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';

const VerifyGoogleAnalytics = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const search = new URLSearchParams(location.search);
  const google_access_code = search.get('code');
  const project_id = atob(localStorage.getItem('table_name'));

  useEffect(() => {
    if (google_access_code) {
      navigate(`/demo/project/${btoa(project_id)}/google-analytics?code=${google_access_code}&mode=show_cr&checkproject=1`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [google_access_code]);

  return (
    <div className='default-page'><Spinner animation="border" /></div>
  )
}

export default VerifyGoogleAnalytics
