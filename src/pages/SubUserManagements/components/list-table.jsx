import React, { useEffect, useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { NotAssignUserList } from '../../../services/user-management';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import AddUserModalList from './AddUser-Modal';
import UpdateUserModalList from './UpdateUser-Modal';
import { useSelector } from 'react-redux';
import { CommonSearchBar, getPagination } from '../../../helper';

const ListTable = ({ data, fetchUserList, show, setShow, loading, handleShow }) => {
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const handleUpdateClose = () => setUpdateShow(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [subUserList, setSubUserList] = useState([]);
  const [userId, setUserId] = useState(null);

  const handleUpdateShow = (id, item) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const handleClose = () => setShow(false);

  useEffect(() => {
    if (userInfo) {
      setUserId(userInfo?.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const NotAssignUser = async () => {
    try {
      const { data, status } = await NotAssignUserList(userId);
      if (status === 200) {
        setSubUserList(data?.data);
      }
    } catch (error) {

    }
  };

  useEffect(() => {
    if (userId) {
      NotAssignUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const columns = [
    {
      dataField: 'id',
      text: 'NO.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'first_name',
      text: 'User',
    },
    {
      dataField: 'email',
      text: 'Email ID',
    },
    {
      dataField: 'is_active',
      text: 'Status',
      formatter: (_, item) => {
        return (
          <>
            {item?.is_active == 3 ?
              <span className={item?.is_active == 3 ? 'status-btn pending' : ''}>
                Pending
              </span> :
              <span className={item?.is_active == 1 ? 'status-btn active' : 'status-btn deactive'} >
                {item?.is_active == 1 ? 'Active' : 'Deactive'}
              </span>
            }
          </>
        );
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='text-nowrap project-btn'>
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id, item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];
  const tableId = 'sub_user';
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
              <h5 className="g-title mb-3">Projects Management</h5>
              <div className='title-list-block'>
                <CommonSearchBar searchProps={props.searchProps}/>
                <div className='action-btn'>
                  {subUserList?.length == 0 ? <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">User didn't create</Tooltip>}>
                    <button type="button" className="btn btn-primary btn-sm ms-auto">
                      <i className="ri-add-line align-middle me-2"></i> Assign Project
                    </button>
                  </OverlayTrigger> : <button type="button" className="btn btn-primary btn-sm ms-auto" onClick={handleShow}>
                    <i className="ri-add-line align-middle me-2"></i> Assign Project
                  </button>}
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
      <Modal className="add-user-modal" show={show} onHide={handleClose} centered fullscreen fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Assign Projects</h4>
                <div className='close-icon' onClick={handleClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <AddUserModalList setShow={setShow} fetchUserList={fetchUserList} subUserList={subUserList} NotAssignUser={NotAssignUser} />
            </div>
          </div>
        </div>
      </Modal>
      <Modal
        className="add-user-modal"
        show={updateShow}
        onHide={handleUpdateClose}
        centered fullscreen={true} fade="false"
      >
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4>Update Assign Projects</h4>
                  <div className='close-icon' onClick={handleUpdateClose}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <UpdateUserModalList
                  fetchUserList={fetchUserList}
                  setUpdateShow={setUpdateShow}
                  itemId={itemId}
                />
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
};

export default ListTable;
