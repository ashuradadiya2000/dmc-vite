import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { CheckSubscription } from '../../helper';
import ListTable from './components/list-table';
import { MaillistData } from '../../services/mail-notification';

const NotificationsMail = () => {
  const { expired, varified } = CheckSubscription();
  const [mailList, setMailList] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMailList = async () => {
    try {
      setLoading(true);
      const { data, status } = await MaillistData();
      if (status === 200) {
        setMailList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (expired && varified) {
      fetchMailList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="card">
        <div className="card-body p-4">
          <div className="btn-groups mb-3">
            <h5 className="mb-0">Notifications Mail</h5>
          </div>
          <div className="gtable">
            <ListTable
              data={mailList}
              fetchMailList={fetchMailList}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationsMail;
