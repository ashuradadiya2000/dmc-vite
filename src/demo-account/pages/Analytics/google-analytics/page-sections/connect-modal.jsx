import React, { useEffect, useState } from 'react'
import SearchSelect from '../../../../components/select'
import { Spinner } from 'react-bootstrap';

const ConnectModal = ({ setShow, loading, accountInfo, modelIcon, GooglePropertyStore }) => {
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedProperties, setSelectedProperties] = useState(null);

  const handleSelectAccount = (obj) => {
    setSelectedAccount(obj);
    setSelectedProperties(null);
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
