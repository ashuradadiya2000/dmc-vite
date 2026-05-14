import React from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import SearchSelect from '../../../../../components/select';

const LinkedinConnectModal = ({ show, handleClose, accountsData, setSelectedPageAccount, selectedPageAccount, LinkedinStoreAccounts, loadingAccount, loadingDestroy, handleLinkedinDestroy, accountLoading }) => {
  return (
    <>
      <Modal show={show} onHide={handleClose} backdropClassName="backdrop-overly" size={'md'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Connect Linkedin Page</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="form-group mb-3">
              <label className="form-label">Linkedin page name</label>
              <SearchSelect
                options={accountsData || []}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.id}
                onChange={(item) => {
                  setSelectedPageAccount(item);
                }}
                placeholder="Select page list"
                value={selectedPageAccount ?? ''}
                formatOptionLabel={accountsData => (
                  <div className="account-page-item">
                    <span>{accountsData?.name}</span>
                    <small>{accountsData?.username}</small>
                  </div>
                )}
                isLoading={accountLoading}
              />
            </div>
          </div>
          <div className='modal-footer'>
            {accountsData?.length === 0 &&
              <button className='btn btn-danger btn-sm' disabled={loadingDestroy} type="button" onClick={handleLinkedinDestroy}>
                Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
              </button>
            }
            <button className='btn btn-primary btn-sm' disabled={!selectedPageAccount || loadingAccount} type="button" onClick={() => LinkedinStoreAccounts(selectedPageAccount)}>
              Connect {loadingAccount && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </>
      </Modal>
    </>
  )
}

export default LinkedinConnectModal
