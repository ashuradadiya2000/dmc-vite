import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import moment from 'moment'; import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';

const LinkedinDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(30, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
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
      "linkedin_page_id": "14557940",
      "linkedin_access_token": "AQVKVWIspXPMs3wcsrSsg9bxLrLRChaBNbjfyMC5HtCUC10faxIAWcUMqSoK9McEsWXUuk_ceqUAolVREIaT6UUnbkozvf1Ikfj-uthYhT7DXgg507m2akS-8CylOIPlmHaHus1bMnWT-NhgRgMtcEfQGxXSXrco1G-lh_x_mQrmxPEDYKLnEqmLzoZOI3Pom9iVH0dWOFIbziR8pdFMtYkjyhcTzUtlDDdV-V7m4Wp2cEPT_0XdqgTsJ_gJ68YWPSi0syY_oYNJpSV7QYoY1J78BNqbvcJaLU4Flfnr3gGU48nkP7vuP8DDTeMVkSQloixUcZVbUKTirw3oDEoQ0vEvMX2p9Q",
      "id": "b2e86950-deba-4e55",
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "title": "demo",
      "url": "https://www.demo.com",
      "project_con_token": {
        "project_id": "b2e86950-deba-4e55",
        "linkedin_access_token": "AQVKVWIspXPMs3wcsrSsg9bxLrLRChaBNbjfyMC5HtCUC10faxIAWcUMqSoK9McEsWXUuk_ceqUAolVREIaT6UUnbkozvf1Ikfj-uthYhT7DXgg507m2akS-8CylOIPlmHaHus1bMnWT-NhgRgMtcEfQGxXSXrco1G-lh_x_mQrmxPEDYKLnEqmLzoZOI3Pom9iVH0dWOFIbziR8pdFMtYkjyhcTzUtlDDdV-V7m4Wp2cEPT_0XdqgTsJ_gJ68YWPSi0syY_oYNJpSV7QYoY1J78BNqbvcJaLU4Flfnr3gGU48nkP7vuP8DDTeMVkSQloixUcZVbUKTirw3oDEoQ0vEvMX2p9Q",
        "linkedin_page_id": "14557940"
      },
      "account_name": "Demo Interiors",
      "curr_followers": 5,
      "unique_visitors": 233,
      "visitors": 758,
      "engagement": 7.639566773175882
    }
  ]
  return (
    <>
      <DashboardTable
        loading={loading}
        dataLoading={dataLoading}
        projectAllData={dataList}
        setProjectAllData={setProjectAllData}
        setLoading={setLoading}
        handleShow={handleShow}
        setSelectCustomDate={setSelectCustomDate}
        handleShowAdd={handleShowAdd}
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
    </>
  )
}

export default LinkedinDashboardPage