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
