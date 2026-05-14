import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Badge, Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import UpdateMailModal from './UpdateMail';
import AddMailModal from './AddMail';
import { DeleteMail, MailStatus } from '../../../services/mail-notification';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import TablePagination from '../../../components/table/table-pagination';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, errorToast, getPagination} from '../../../helper';

const ListTable = ({ data, fetchMailList, loading }) => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state);
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true);
  };
  const handleUpdateClose = () => setUpdateShow(false);

  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const handleClose = () => setShow(false);

  const handleDeleteMail = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteMail(itemId);
      if (status === 200) {
        await fetchMailList(data?.data);
        setShowDelete(false);
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);

      errorToast(error);
    }
  };

  const handleMailStatus = async () => {
    try {
      const { data, status } = await MailStatus();
      if (status === 200) {
        toast.success(data?.message);
        navigate(window.location.pathname + '?checkuser=1')
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'NO.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
    },
    {
      dataField: 'is_verified',
      text: 'Email Verified',
      formatter: (_, item) => {
        return (
          item?.is_verified == 0 ? <Badge bg="warning" text="dark">Pending</Badge> : <Badge bg="success">Yes</Badge>
          // <span className='text-capitalize'>{item?.is_verified == 0 ? "No" : "Yes"}</span>
        );
      },
    },
    {
      dataField: 'mail_schedule',
      text: 'Schedule type',
      formatter: (_, item) => {
        return (
          <span className='text-capitalize'>{item?.mail_schedule}</span>
        );
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='text-nowrap'>
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'notification';
  const { pagination } = TablePagination(data, tableId, 50);

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='status-block'>
                  <div className='status-item'>
                    <h6 className="m-0 me-3">Email Notifications</h6>
                    <div className="form-check form-switch custom-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="Status"
                        checked={userInfo?.userInfo?.mail_status == 1 ? true : false}
                        onChange={() => handleMailStatus()}
                      />
                      <label className="form-check-label" htmlFor="Status">
                        {userInfo?.userInfo?.mail_status == 1 ? 'ON' : 'OFF'}
                      </label>
                    </div>
                  </div>
                </div>
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm ms-auto" onClick={handleShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add Mail
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(data, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <Modal className="add-features-modal" size={'md'} show={show} onHide={handleClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">
              Add Mail
            </h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <AddMailModal setShow={setShow} fetchMailList={fetchMailList} />
        </>
      </Modal>
      <Modal
        className="add-features-modal"
        size={'md'}
        show={updateShow}
        onHide={handleUpdateClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">
              Update Mail
            </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateMailModal
            fetchMailList={fetchMailList}
            setUpdateShow={setUpdateShow}
            itemId={itemId}
          />
        </>
      </Modal>
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Mail'
        btnComponent={<button type="button" onClick={handleDeleteMail} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
