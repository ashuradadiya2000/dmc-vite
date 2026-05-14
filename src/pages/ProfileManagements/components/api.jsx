import React, { useEffect, useRef, useState } from 'react'
import { RefreshKey } from '../../../services/profile';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import copy from "copy-to-clipboard";
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import { errorToast, isArrayValid } from '../../../helper';

const ApiKey = () => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(null);
  const [isExistApiLable, setExistApiLable] = useState(false);
  const teams = localStorage.getItem('teams');
  const textRef = useRef();
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    if (userInfo) {
      setRefreshKey(userInfo);
    }
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const handleRefreshKey = async () => {
    try {
      setLoading(true);
      const { data, status } = await RefreshKey();
      if (status === 200) {
        toast.success(data?.message);
        setRefreshKey(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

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

  useEffect(() => {
    const userSubDetails = userInfo?.user_sub_details;
    if (Array.isArray(userSubDetails)) {
      isArrayValid(userSubDetails)?.some((item) => {
        if (item?.subscription_json) {
          const subscription = JSON.parse(item?.subscription_json);
          const list = subscription?.subscription_feature;
          if (list && list?.length > 0 && Array.isArray(list)) {
            for (const feature of list) {
              for (const item2 of feature?.feature_items) {
                if (item2?.default_label === "api" && item2?.value == 1) {
                  return setExistApiLable(true);
                }
              }
            }
          }
        }
        return false;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  return (
    <>
      {teams === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          <div className="card api-card mb-0">
            <div className="card-body p-4">
              {isExistApiLable ? (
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
                        <button className='btn btn-primary btn-sm' disabled={loading || teams === 'false'} type="submit" onClick={handleRefreshKey}>
                          Refresh key {loading && <Spinner size='sm' className="ms-2" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="alert alert-warning mb-0" role="alert">
                  You don't have subscription having "API", if you want to use this feature, you will have to upgrade to plan.
                </div>
              )}
            </div>
          </div>
        </>
      }
    </>
  )
}

export default ApiKey
