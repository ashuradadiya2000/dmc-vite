import React, { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import SearchSelect from '../../../../components/select';
import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';

const AnalyticsDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [show, setShow] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [selectedAccount, setSelectedAccount] = useState('');
  const [selectedProperties, setSelectedProperties] = useState('');
  const [accountList, setAccountList] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [propertyAccount, setPropertyAccount] = useState([]);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const reporting = localStorage.getItem('ga_or_gsc');

  const handleShowAdd = () => {
    setShowAdd(true);
  };
  const handleClose = () => {
    setSelectedAccount('');
    setSelectedProperties('');
    setPropertyAccount([]);
    setShow(false);
  }
  const handleShow = (item) => {
    setAccountList(item);
    setShow(true)
  };




  const [loadingToken, setLoadingToken] = useState(false);

  const sortedItems = [...projectAllData]?.sort((a, b) => {
    if (a.property_id && !b.property_id) return -1;
    if (!a.property_id && b.property_id) return 1;
    return 0;
  });
  return (
    <>
      <DashboardTable
        loading={loading}
        dataLoading={dataLoading}
        projectAllData={sortedItems}
        loadingToken={loadingToken}
        setLoading={setLoading}
        handleShow={handleShow}
        setDateList={setDateList}
        setProjectAllData={setProjectAllData}
        handleShowAdd={handleShowAdd}
      />
      <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Google Search Properties</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="form-group mb-3">
              <label className="form-label">Google Analytics accounts:</label>
              <SearchSelect
                options={propertyAccount || []}
                getOptionLabel={(opt) => opt?.accountName}
                getOptionValue={(opt) => opt?.accountId}
                onChange={(obj) => {
                  setSelectedAccount(obj);
                }}
                placeholder="Select account"
                value={selectedAccount ?? ''}
                isLoading={propertyLoading}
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
            <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
            <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || !selectedProperties || accountLoading} > Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
          </div>
        </>
      </Modal>
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject />
          </div>
        </>
      </Modal>
    </>
  )
}

export default AnalyticsDashboardPage