import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import SearchSelect from '../../../../components/select';
import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';

const ConsoleDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 3);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(3, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(addPastDate)).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const reporting = localStorage.getItem('ga_or_gsc');

  const handleShowAdd = () => {
    setShowAdd(true);
  };
  const handleClose = () => {
    setAccountInfo([]);
    setSelectedProperty('');
    setAccountList('');
    setShow(false);
  };
  const handleShow = (item) => {
    setAccountList(item);
    setShow(true);
  };

  useEffect(() => {
    if (reporting === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, isUpdated]);

  

  const [loadingToken, setLoadingToken] = useState(false);
 
  const sortedItems = [...projectAllData]?.sort((a, b) => {
    if (a.gs_site_url && !b.gs_site_url) return -1;
    if (!a.gs_site_url && b.gs_site_url) return 1;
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
                  isLoading={propertyLoading}
                />
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
              {/* <button type='button' className='btn btn-primary btn-sm' disabled={!selectedProperty || accountLoading} onClick={() => GoogleSearchPropertyStore(selectedProperty)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button> */}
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

export default ConsoleDashboardPage