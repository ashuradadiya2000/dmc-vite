import React, { useEffect, useState } from 'react'
import SearchSelect from '../../../../components/select'
import { Spinner } from 'react-bootstrap';
import { GSearchPropertyGet } from '../../../../services/google-console';
import { useParams } from 'react-router-dom';

const ConnectModal = ({ accountInfo, propertyLoading, handleClose, modelIcon, GoogleSearchPropertyStore }) => {
  const { id } = useParams();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const google_search_token = localStorage.getItem('google_search_token');

  useEffect(() => {
    if (google_search_token) {
      GsProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [google_search_token]);

  const GsProperty = async () => {
    try {
      var { data, status } = await GSearchPropertyGet(atob(id));
      if (status === 200) {
        if (data?.data?.siteProperty !== "null" && data?.data?.siteProperty !== null) {
          localStorage.setItem('site_property', data?.data?.siteProperty);
        }
        const obj = accountInfo?.find(obj => obj?.siteUrl === data?.data?.siteProperty);
        setSelectedProperty(obj);
      }
    } catch (error) {
       
      
    }
  };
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
