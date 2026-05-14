import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import moment from 'moment';
import DashboardAddProject from '../../../components/dashbord-add-project';
import DashboardTable from './dashboard-table';
import SocilaMediaExpiredCard from '../../../../components/expired-card/social-media-card';

const YoutubeDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(7, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const [lifeTimeDate, setLifeTimeDate] = useState('');
  const social_media_profiles = localStorage.getItem('social_media_profiles');

  const handleShowAdd = () => {
    setShowAdd(true);
  };
  const dataList = [

  ]
  return (
    <>{social_media_profiles === 'false' ? <>
      <div className='title-list-block'>
        <h5 className='mb-0'>Social Media</h5>
      </div>
      <SocilaMediaExpiredCard />
    </> : <>
      <DashboardTable
        loading={loading}
        dataLoading={dataLoading}
        projectAllData={dataList}
        setProjectAllData={setProjectAllData}
        setLoading={setLoading}
        setSelectCustomDate={setSelectCustomDate}
        handleShowAdd={handleShowAdd}
        lifeTimeDate={lifeTimeDate}
      />
    </>}
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject/>
          </div>
        </>
      </Modal>
    </>
  )
}

export default YoutubeDashboardPage