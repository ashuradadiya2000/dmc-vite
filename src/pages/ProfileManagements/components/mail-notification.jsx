import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { MailUserNotification, UpdateUserNotification } from '../../../services/user-management';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../../helper';

const MailNotification = () => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [mailNotification, setMailNotification] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMailNotification = async () => {
    try {
      const { data, status } = await MailUserNotification(userInfo?.id);
      if (status === 200) {
        setMailNotification(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (userInfo) {
      fetchMailNotification();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const handleUpdateNotification = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('daily_key_ranking', mailNotification?.daily_key_ranking == true ? 1 : 0);
      // formData.append('weekly_key_ranking', mailNotification?.weekly_key_ranking == true ? 1 : 0);
      formData.append('google_ads_daily_report', mailNotification?.google_ads_daily_report == true ? 1 : 0);
      // formData.append('google_ads_weekly_report', mailNotification?.google_ads_weekly_report == true ? 1 : 0);
      formData.append('seo_audi_report', mailNotification?.seo_audi_report == true ? 1 : 0);
      var { data, status } = await UpdateUserNotification(mailNotification?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        await fetchMailNotification();
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    const { name, checked } = e.target;
    setMailNotification(prevCheckboxes => ({
      ...prevCheckboxes,
      [name]: checked
    }));
  };

  return (
    <div className="card mb-0">
      <div className="card-body p-4">
        <form onSubmit={handleUpdateNotification}>
          <div className='checkbox-list mb-4'>
            <div className={`checkbox checkbox-primary ${userInfo?.mail_notification == 0 ? 'disabled' : ''}`}>
              <input
                type="checkbox"
                name="daily_key_ranking"
                id="daily_key_ranking"
                className="form-check-input"
                checked={mailNotification?.daily_key_ranking == 1 ? true : false}
                onChange={handleChangeFields}
                disabled={userInfo?.mail_notification == 0}
              />
              <label htmlFor="daily_key_ranking">Daily Keyword Ranking</label>
            </div>
            {/* <div className={`checkbox checkbox-primary ${userInfo?.mail_notification == 0 ? 'disabled' : ''}`}>
              <input
                type="checkbox"
                name="weekly_key_ranking"
                id="weekly_key_ranking"
                className="form-check-input"
                checked={mailNotification?.weekly_key_ranking == 1 ? true : false}
                onChange={handleChangeFields}
                disabled={userInfo?.mail_notification == 0}
              />
              <label htmlFor="weekly_key_ranking">Weekly Keyword Ranking</label>
            </div> */}
            <div className={`checkbox checkbox-primary ${userInfo?.mail_notification == 0 ? 'disabled' : ''}`}>
              <input
                type="checkbox"
                name="google_ads_daily_report"
                id="google_ads_daily_report"
                className="form-check-input"
                checked={mailNotification?.google_ads_daily_report == 1 ? true : false}
                onChange={handleChangeFields}
                disabled={userInfo?.mail_notification == 0}
              />
              <label htmlFor="google_ads_daily_report">Google Ads Daily Notifications</label>
            </div>
            {/* <div className={`checkbox checkbox-primary ${userInfo?.mail_notification == 0 ? 'disabled' : ''}`}>
              <input
                type="checkbox"
                name="google_ads_weekly_report"
                id="google_ads_weekly_report"
                className="form-check-input"
                checked={mailNotification?.google_ads_weekly_report == 1 ? true : false}
                onChange={handleChangeFields}
                disabled={userInfo?.mail_notification == 0}
              />
              <label htmlFor="google_ads_weekly_report">Google Ads Weekly Notifications</label>
            </div> */}
            <div className={`checkbox checkbox-primary ${userInfo?.mail_notification == 0 ? 'disabled' : ''}`}>
              <input
                type="checkbox"
                name="seo_audi_report"
                id="seo_audi_report"
                className="form-check-input"
                checked={mailNotification?.seo_audi_report == 1 ? true : false}
                onChange={handleChangeFields}
                disabled={userInfo?.mail_notification == 0}
              />
              <label htmlFor="seo_audi_report">On Page Audit Notifications</label>
            </div>
          </div>
          <button className='btn btn-primary btn-sm min-100' disabled={loading} type="submit">
            Submit {loading && <Spinner animation="border" size='sm' className="ms-2" />}
          </button>
        </form>
      </div>
    </div>
  )
}

export default MailNotification