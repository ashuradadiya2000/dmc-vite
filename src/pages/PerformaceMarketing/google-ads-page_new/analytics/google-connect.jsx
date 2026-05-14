import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import AccountInfoTable from './components/account-info-table';
import { GetAccounts } from '../../../../services/google-ads';
import { useLocation, useNavigate } from 'react-router-dom';

const GoogleConnectPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [accountInfo, setAccountInfo] = useState([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const googleToken = localStorage.getItem('google_token');

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      setShow(true);
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  useEffect(() => {
    if (googleToken) {
      GoogleGetAccounts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const GoogleGetAccounts = async () => {
    try {
      if (googleToken) {
        setLoading(true);
        let payload = {
          refreshToken: "True",
          mytoken: googleToken,
        };
        var { data, status } = await GetAccounts(payload);
        if (status === 200) {
          setAccountInfo(data);
        }
        setLoading(true);
      }
    } catch (error) {
      setLoading(false);
       
    }
  };
  return (
    <>
      <Modal show={show} onHide={handleClose} size={'lg'} keyboard={false} backdrop="static">
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Account Info</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="gtable">
              <AccountInfoTable
                data={accountInfo}
                loading={loading}
                // CampaignsList={CampaignsList}
                // handleClose={handleClose}
                setShow={setShow}
              />
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default GoogleConnectPage
