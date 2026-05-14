import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { ProjectRestoreMain, ProjectRestoreRequest } from '../../services/projects';
import { Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { errorToast } from '../../helper';

const RestoreRow = ({ item, GetProjectTrashedList }) => {
  const { role } = useSelector((state) => state?.user);
  const [restoreLoading, setRestoreLoading] = useState(false);

  const ProjectRestoreList = async (item) => {
    try {
      setRestoreLoading(true);
      const formData = new FormData();
      formData.append('projectId', item?.id);
      if (role === 'super_admin') {
        const { data, status } = await ProjectRestoreMain(formData);
        if (status === 200) {
          toast.success(data?.message);
          await GetProjectTrashedList();
        }
      } else {
        const { data, status } = await ProjectRestoreRequest(formData);
        if (status === 200) {
          toast.success(data?.message);
          await GetProjectTrashedList();
        }
      }
      setRestoreLoading(false);
    } catch (error) {
      setRestoreLoading(false);
       
      errorToast(error);
    }
  };
  return (
    <>
      <button className={`text-primary p-1 ${role === 'super_admin' && item?.restore_status == 1 ? 'notification_active' : ''}`} style={{ border: 0 }} disabled={restoreLoading || role !== 'super_admin' && item?.restore_status == 1} onClick={() => ProjectRestoreList(item)}>
        {restoreLoading ? <Spinner animation="border" variant="secondary" size='sm' /> : <i className="ri-loop-left-line font-size-16"></i>}
      </button>
    </>
  )
}

export default RestoreRow
