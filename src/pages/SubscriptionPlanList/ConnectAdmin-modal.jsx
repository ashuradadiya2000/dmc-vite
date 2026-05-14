import { useState } from 'react';
import { Modal, Spinner } from 'react-bootstrap'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { UserLimitNotify } from '../../services/subscription';
import { errorToast } from '../../helper';

const ConnectAdminModal = ({ show, onHide }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [loading, setLoading] = useState(false);
  const handleLimitNotify = async () => {
    try {
      if (userInfo?.id) {
        setLoading(true);
        var { data, status } = await UserLimitNotify(userInfo?.id);
        if (status == 200) {
          toast.success(data?.message);
          onHide();
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };
  return (
    <>
      <Modal show={show} onHide={onHide} keyboard={false} backdrop="static" size='md' centered className='connect-admin-modal' backdropClassName="backdrop-overly-email">
        <div className='modal-body'>
          <button type="button" className="btn-close" onClick={onHide}></button>
          <h6 className='mb-2'>Oops, Limit Reached !</h6>
          <h6 className='mb-0'>Notify Your Admin To Upgrade the Plan</h6>
          <div className='pt-4'>
            <button className='btn btn-sm btn-danger min-100' disabled={loading} onClick={handleLimitNotify}>Notify {loading && <Spinner className="ms-2" size='sm' />}</button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ConnectAdminModal
