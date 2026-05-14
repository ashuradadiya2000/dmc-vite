import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { changeProjectStatus } from '../../services/projects';
import { errorToast } from '../../helper';

const ActiveStatusColumn = ({ item, role }) => {
  const [isActive, setIsActive] = useState(item?.is_active);
  const handleActive = async (id) => {
    try {
      const { data, status } = await changeProjectStatus(id);
      if (status === 200) {
        toast.success(data?.message);
        if (data?.data) {
          setIsActive(data?.data?.is_active);
        }
      }
    } catch (error) {
       
      errorToast(error);
    }
  };
  return (
    <>
      <input className="form-check-input"
        type="checkbox"
        role="switch"
        onChange={() => handleActive(item?.id)}
        checked={isActive == 1 ? true : false}
        disabled={role === "super_admin"}
      />
    </>
  )
}

export default ActiveStatusColumn
