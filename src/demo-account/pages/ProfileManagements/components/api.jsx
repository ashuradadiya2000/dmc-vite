import React, { useEffect, useRef, useState } from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import copy from "copy-to-clipboard";
import { userProfileData } from '../data';

const ApiKey = () => {
  const [refreshKey, setRefreshKey] = useState(null);
  const teams = localStorage.getItem('teams');
  useEffect(() => {
    if (userProfileData) {
      setRefreshKey(userProfileData);
    }
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, []);

  const textRef = useRef();
  const [copyMessage, setCopyMessage] = useState('');
  const copyToClipboard = () => {
    let copyText = textRef.current.value;
    let isCopy = copy(copyText);
    if (isCopy) {
      setCopyMessage('Copied!');
      setTimeout(() => {
        setCopyMessage('');
      }, 4000);
    }
  };

  return (
    <>
      <div className="card api-card mb-0">
        <div className="card-body p-4">
          <div className='row'>
            <div className='col-md-8 col-xxl-6'>
              <div className='form-group'>
                <label className="form-label mb-md-0 text-nowrap">Api key</label>
                <div className='input-btn-block'>
                  <div className='input-group'>
                    <input
                      disabled
                      placeholder="Api key"
                      name="first_name"
                      type="text"
                      className="form-control"
                      value={refreshKey?.api_key}
                      ref={textRef}
                    />
                    <OverlayTrigger
                      overlay={
                        <Tooltip className="copy-tooltip">{copyMessage ? copyMessage : 'Copy to Clipboard'}</Tooltip>
                      }
                    >
                      <span onClick={copyToClipboard} className='copy-btn input-group-text'><i className="ri-file-copy-line"></i></span>
                    </OverlayTrigger>
                  </div>
                  <button className='btn btn-primary btn-sm' type="submit" >
                    Refresh key
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ApiKey
