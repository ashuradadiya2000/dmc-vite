import { UserDashboardActive } from '../../../services/common';
import { toast } from 'react-toastify';
import { errorToast } from '../../../helper';
import { useState } from 'react';
import { Spinner } from 'react-bootstrap';

const StatusRow = ({ item, fetchClient }) => {
  const [loading, setLoading] = useState(false);

  const handleActiveClient = async (id) => {
    try {
      setLoading(true);
      const { data, status } = await UserDashboardActive(id);
      if (status === 200) {
        toast.success(data?.message);
        await fetchClient();
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  const statusList = item?.is_active === 1 ? 'active' : item?.is_active === 0 ? 'deactived' : item?.is_active === 3 ? 'pending' : ''
  return (
    <>
      <button disabled={loading} className={`table-status-btn ${statusList}`}
        onClick={() => handleActiveClient(item?.id)}
      >
        {statusList}{loading && <Spinner className="ms-1" size='sm' />}
      </button>
    </>
  )
}

export default StatusRow
