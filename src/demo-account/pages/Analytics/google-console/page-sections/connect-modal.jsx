import React, { useEffect, useState } from 'react'
import SearchSelect from '../../../../components/select'
import { Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

const ConnectModal = ({ accountInfo, propertyLoading, handleClose, modelIcon, GoogleSearchPropertyStore }) => {
  const [selectedProperty, setSelectedProperty] = useState(null);


  const handleConnectAccount = (siteUrl) => {
    GoogleSearchPropertyStore(siteUrl);
  };
  return (
    <>
      <div className='modal-body'>
        <div className="form-group mb-3">
          <label className="form-label">Url:</label>
          <SearchSelect
            options={accountInfo || []}
            getOptionLabel={(opt) => opt?.siteUrl}
            getOptionValue={(opt) => opt?.siteUrl}
            onChange={(item) => {
              setSelectedProperty(item);
            }}
            placeholder="Select account"
            value={selectedProperty ?? ''}
          />
        </div>
      </div>
      <div className='modal-footer'>
        {modelIcon &&
          <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>}
        <button type='button' className='btn btn-primary btn-sm' disabled={!selectedProperty || propertyLoading} onClick={() => handleConnectAccount(selectedProperty?.siteUrl)}> Connect {propertyLoading && <Spinner className="ms-2" size='sm' />}</button>
      </div>
    </>
  )
}

export default ConnectModal
