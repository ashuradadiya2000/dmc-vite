import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import moment from 'moment';
import DashboardAddProject from '../../../components/dashbord-add-project';
import DashboardTable from './dashboard-table';

const InstagramDashboardPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false, 'periodName': "Last 7 Days" });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  const handleShow = (item) => {
    setAccountList(item);
    setShow(true);
  };


  const dataList = [
    {
      "project_id": "1571feb6-58bf-468e-a0b4-0c4a3f138ee6",
      "insta_access_token": "EAAWQRgN9OOMBOZBZB6HktcFDm3CoLE9TW8a9i4r7lHWTd1HSWQdYTgW5IcGcpoHwUp0zP2ZC9bkcZA67tq6n5s3o8Y8tmv1afWmz0RueR7cNh4gbmoBDkCTjoJ9nQ0qyHu9hhV8EFLQzqg7tRZBlFpKNP1glED8UMCAnF9IOZB0FZB85HI7jQhO3lKLmc7MxZCu34HBui35ZB5AZCoiH4Q5b7uaZCLnRWWmZC9ZBinp8fEXNOrDAT3ZB9ZBgP4ZA",
      "insta_acc_id": "17841460049474862",
      "id": "1571feb6-58bf-468e-a0b4-0c4a3f138ee6",
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "title": "demo",
      "url": "https://www.demo.com",
      "project_con_token": {
        "project_id": "1571feb6-58bf-468e-a0b4-0c4a3f138ee6",
        "insta_access_token": "EAAWQRgN9OOMBOZBZB6HktcFDm3CoLE9TW8a9i4r7lHWTd1HSWQdYTgW5IcGcpoHwUp0zP2ZC9bkcZA67tq6n5s3o8Y8tmv1afWmz0RueR7cNh4gbmoBDkCTjoJ9nQ0qyHu9hhV8EFLQzqg7tRZBlFpKNP1glED8UMCAnF9IOZB0FZB85HI7jQhO3lKLmc7MxZCu34HBui35ZB5AZCoiH4Q5b7uaZCLnRWWmZC9ZBinp8fEXNOrDAT3ZB9ZBgP4ZA",
        "insta_acc_id": "17841460049474862"
      },
      "account_name": "Demo Interiors",
      "curr_likes": 400,
      "pre_likes": 200,
      "curr_impressions": 12,
      "pre_impressions": 8,
      "curr_comments": 0,
      "pre_comments": 0,
      "curr_reach": 45,
      "pre_reach": 40,
      "curr_shares": 0,
      "pre_shares": 0,
      "curr_profile_views": 5,
      "pre_profile_views": 41,
      "schedule_posts": 10,
      "total_posts": 49,
      "total_followers": 46,
      "curr_data": {
        "comments": 4,
        "follower_count": 0,
        "impressions": 12,
        "likes": 0,
        "profile_links_taps": 0,
        "profile_views": 5,
        "reach": 4,
        "saves": 0,
        "shares": 0
      },
      "pre_data": {
        "comments": 0,
        "follower_count": 0,
        "impressions": 1,
        "likes": 0,
        "profile_links_taps": 0,
        "profile_views": 0,
        "reach": 1,
        "saves": 0,
        "shares": 0
      }
    }
  ]

  return (
    <>
      <DashboardTable
        loading={loading}
        projectAllData={dataList}
        setProjectAllData={setProjectAllData}
        setLoading={setLoading}
        handleShow={handleShow}
        setSelectChartStatus={setSelectChartStatus}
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

export default InstagramDashboardPage