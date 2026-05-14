import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { userActive } from '../../../services/user-management';
import { useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../../helper';

const StatusColumn = ({ item, fetchUserList }) => {
  const { role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [isActiveLoading, setIsActiveLoading] = useState(false);

  const handleActiveUser = async (id) => {
    try {
      setIsActiveLoading(true);
      const { data, status } = await userActive(id);
      if (status === 200) {
        await fetchUserList();
        toast.success(data?.message);
      }
      setIsActiveLoading(false);
    } catch (error) {
      setIsActiveLoading(false);
      errorToast(error);
    }
  };

  return (
    <>
      <button className={`status-btn ${(item?.role === "admin" || item?.role === "sub_assign_user" || role === 'sub_admin' && item?.role === "sub_admin") ? 'disabled active' : item?.is_active == 1 ? 'active' : 'deactive'}`} disabled={userInfo?.is_active == 3 || item?.role === "admin" || item?.role === "sub_assign_user" || role === 'sub_admin' && item?.role === "sub_admin"} onClick={() => handleActiveUser(item?.id)}>
        {item?.is_active == 1 ? 'Active' : 'Deactive'} {isActiveLoading && <Spinner size='sm' className="ms-2" />}
      </button>
    </>
  )
}

export default StatusColumn
