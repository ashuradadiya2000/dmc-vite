import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { toast } from 'react-toastify';
import { SubUserListDetail } from '../../services/user-management';
import { CheckSubscription, errorToast } from '../../helper';

const SubUserManagement = () => {
  const { expired, varified } = CheckSubscription();
  const [show, setShow] = useState(false);
  const [userList, setUserList] = useState([]);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);

  const fetchUserList = async () => {
    try {
      setLoading(true);
      const { data, status } = await SubUserListDetail();
      if (status === 200) {
        setUserList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    if (expired && varified) {
      fetchUserList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <>
      <div className="card mb-0">
        <div className="card-body p-4">
          <div className="gtable">
            <ListTable
              data={userList}
              fetchUserList={fetchUserList}
              show={show}
              setShow={setShow}
              loading={loading}
              handleShow={handleShow}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SubUserManagement;
