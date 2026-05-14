import React, { useEffect, useState } from 'react'
import SearchSelect from '../../../../components/select'
import { GaPropertyGet } from '../../../../services/google-analytics';
import { Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const ConnectModal = ({ setShow, loading, setPageLoading, accountInfo, modelIcon, GooglePropertyStore }) => {
  const { id } = useParams();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedProperties, setSelectedProperties] = useState(null);
  const google_access_token = localStorage.getItem('google_access_token');

  const handleSelectAccount = (obj) => {
    setSelectedAccount(obj);
    setSelectedProperties(null);
  };

  useEffect(() => {
    if (google_access_token) {
      GaGetProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [google_access_token]);

  const GaGetProperty = async () => {
    try {
      var { data, status } = await GaPropertyGet(atob(id));
      if (status === 200) {
        const accountObj = accountInfo?.find((el) => el?.accountId === data?.data?.ga_account_id);
        setSelectedAccount(accountObj);
        const propertyObj = accountObj?.propertySummaries?.find((item) => item?.propertyId === data?.data?.ga_property_id);;
        setSelectedProperties(propertyObj);
        if (data?.data?.ga_property_id !== "null" && data?.data?.ga_property_id !== null && data?.data?.ga_account_id !== "null" && data?.data?.ga_account_id !== null) {
          localStorage.setItem('google_property_id', data?.data?.ga_property_id);
          localStorage.setItem('google_account_id', data?.data?.ga_account_id);
        }
      }
    } catch (error) {
       
    }
  };


  const handleConnectAccount = (accountId, propertyId) => {
    GooglePropertyStore(accountId, propertyId);
    setPageLoading(true);
  };
  return (
    <>
      <div className='modal-body'>
        <div className="form-group mb-3">
          <label className="form-label">Google Analytics accounts:</label>
          <SearchSelect
            options={accountInfo || []}
            getOptionLabel={(opt) => opt?.accountName}
            getOptionValue={(opt) => opt?.accountId}
            onChange={(obj) => {
              handleSelectAccount(obj);
            }}
            placeholder="Select account"
            value={selectedAccount ?? ''}
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">Properties & Apps:</label>
          <SearchSelect
            options={selectedAccount?.propertySummaries || []}
            getOptionLabel={(opt) => opt.propertyName}
            getOptionValue={(opt) => opt.propertyId}
            onChange={(obj) => {
              setSelectedProperties(obj);
            }}
            isDisabled={!selectedAccount}
            placeholder="Select Properties"
            value={selectedProperties ?? ''}
          />
        </div>
      </div>
      <div className='modal-footer'>
        <div className='ms-auto'>
          {modelIcon && <button type='button' className='btn btn-secondary btn-sm me-2' onClick={() => {
            setShow(false);
          }}> Cancel </button>}
          <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || !selectedProperties || loading} onClick={() => GooglePropertyStore(selectedAccount?.accountId, selectedProperties?.propertyId)}> Connect {loading && <Spinner className="ms-2" size='sm' />}</button>
        </div>
      </div>
    </>
  )
}

export default ConnectModal
