import React, { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import SearchSelect from '../../../../components/select';
import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';

const FbMetaDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const paid_ads = localStorage.getItem('paid_ads');

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  const handleClose = () => {
    setAccountInfo([]);
    setSelectedAccount('');
    setAccountList('');
    setShow(false);
  };
  const handleShow = (item) => {
    setAccountList(item);
    if (item?.project_con_token_count == 1 && item?.fb_acc_id == null) {
    }
    setShow(true);
  };

  return (
    <>
      <DashboardTable
        loading={loading}
        dataLoading={dataLoading}
        projectAllData={projectAllData}
        setProjectAllData={setProjectAllData}
        setLoading={setLoading}
        handleShow={handleShow}
        setSelectChartStatus={setSelectChartStatus}
        setSelectCustomDate={setSelectCustomDate}
        handleShowAdd={handleShowAdd}
      />
      <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Connect Facebok Ads Account</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="form-group mb-3">
              <label className="form-label">Account name:</label>
              <SearchSelect
                options={accountInfo || []}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.name}
                onChange={(item) => {
                  setSelectedAccount(item);
                  localStorage.removeItem('fb_insight_id');
                }}
                placeholder="Select account"
                value={selectedAccount ?? ''}
                isLoading={loadingData}
                formatOptionLabel={accountInfo => (
                  <div className="project-item">
                    <span>{accountInfo?.name?.replaceAll('_', ' ')}</span>
                  </div>
                )}

              />
            </div>
          </div>
          <div className='modal-footer'>
            <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
            <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} > Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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
            <DashboardAddProject  />
          </div>
        </>
      </Modal>
    </>
  )
}

export default FbMetaDashboardPage