import React, {  useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal} from 'react-bootstrap';
import moment from 'moment';import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card';

const GAdsDashboardPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "LAST_7_DAYS", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [propertyLoading, setPropertyLoading] = useState(false);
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
    setShow(true);
  };

  const dataList = [
    {
      "g_ads_currency": "INR",
      "g_ads_customer_id": "3024181132",
      "g_ads_manager_id": "3024181132",
      "id": "b2e86950-deba-4e55",
      "title": "demo",
      "url": "https://www.demo.com",
      "project_con_token_count": 1,
      "project_con_token": {
        "id": 153,
        "project_id": "b2e86950-deba-4e55",
        "g_ads_customer_id": "3024181132",
        "g_ads_manager_id": "3024181132",
        "g_ads_currency": "INR"
      },
      "account_name": "Demo Interiors",
      "curr_optimization_score": 90.05,
      "pre_optimization_score": 90.05,
      "curr_ctr": 0.02,
      "pre_ctr": 0.03,
      "curr_impressions": 23930,
      "pre_impressions": 15564,
      "curr_clicks": 436,
      "pre_clicks": 521,
      "curr_cost": 21744.61,
      "pre_cost": 23570.65,
      "curr_conv": 15,
      "pre_conv": 18,
      "curr_cost_per_conv": 1449.64,
      "pre_cost_per_conv": 1309.48,
      "curr_cpc": 49.87,
      "pre_cpc": 45.24,
      "curr_cpm": 908.68,
      "pre_cpm": 1514.43,
      "curr_data": {
        "optimization_score": 90.05,
        "impressions": 23930,
        "cpc": 49.87,
        "cpm": 908.68,
        "clicks": 436,
        "interactions": 436,
        "interaction_rate": 1.82,
        "ctr": 0.02,
        "conv": 15,
        "conv_value": 3,
        "cost": 21744.61,
        "cost_per_conv": 1449.64,
        "conv_rate": 3.44,
        "account_name": "Demo Interiors"
      },
      "pre_data": {
        "optimization_score": 90.05,
        "impressions": 15564,
        "cpc": 45.24,
        "cpm": 1514.43,
        "clicks": 521,
        "interactions": 523,
        "interaction_rate": 3.36,
        "ctr": 0.03,
        "conv": 18,
        "conv_value": 2,
        "cost": 23570.65,
        "cost_per_conv": 1309.48,
        "conv_rate": 3.44,
        "account_name": "Demo Interiors"
      }
    }
  ]
  return (
    <>
      {paid_ads === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Google Ads</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        <DashboardTable
          loading={loading}
          setLoading={setLoading}
          handleShow={handleShow}
          setSelectChartStatus={setSelectChartStatus}
          setSelectCustomDate={setSelectCustomDate}
          handleShowAdd={handleShowAdd}
          projectAllData={dataList}
        />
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
      </>}
    </>
  )
}

export default GAdsDashboardPage