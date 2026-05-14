import React, { useEffect, useState } from 'react'
import { Modal } from 'react-bootstrap';
import moment from 'moment';
import SearchSelect from '../../../../components/select';
import DashboardTable from '../facebook/dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';

const FacebookDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false, 'periodName': "Last 7 Days" });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);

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
    setShow(true);
  };

  const dataList = [
    {
      "fb_insight_id": "106492342553218",
      "fb_insight_token": "EAAWQRgN9OOMBO2pED2NG2ZBSqihgduxvZAZAmpNrLXKTvZBesliweFZAPeEuZC9185KDZCvqzpVP54MT3ScbmIUI9SsdtFbbsuZAts2HHy3pTZCOZBYGMP1HjZBcdHhi2X5jfe1LhMfSdqm9xQgSHCrtMg7ZC5iUhSyX6UooeMCrBsm7QZDZgEIdqsEWsA8PqYVlAWkAwC",
      "id": "b2e86950-deba-4e55",
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "title": "demo",
      "url": "https://www.demo.com",
      "project_con_token": {
        "project_id": "b2e86950-deba-4e55",
        "fb_insight_token": "EAAWQRgN9OOMBO2pED2NG2ZBSqihgduxvZAZAmpNrLXKTvZBesliweFZAPeEuZC9185KDZCvqzpVP54MT3ScbmIUI9SsdtFbbsuZAts2HHy3pTZCOZBYGMP1HjZBcdHhi2X5jfe1LhMfSdqm9xQgSHCrtMg7ZC5iUhSyX6UooeMCrBsm7QZDZgEIdqsEWsA8PqYVlAWkAwC",
        "fb_insight_id": "106492342553218"
      },
      "account_name": "Demo Interiors",
      "schedule_posts": 20,
      "curr_like": 182,
      "curr_follower": 20,
      "curr_posts": 20,
      "curr_impression": 4,
      "curr_engagement": 15,
      "curr_link_clicks": 20,
      "pre_like": 50,
      "pre_follower": 15,
      "pre_posts":30,
      "pre_impression": 4,
      "pre_link_clicks": 41,
      "pre_engagement": 12,
    }
  ]

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setProjectAllData(dataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            <h5 className="modal-title">Connect Facebook Ads Account</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="form-group mb-3">
              <label className="form-label">FB page name:</label>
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
            <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount}> Connect </button>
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

export default FacebookDashboardPage