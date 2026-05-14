import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useSelector } from 'react-redux';
import TablePagination from '../../../../components/table/table-pagination';
import AddUserModalList from './AddUser-Modal';
import UpdateUserModalList from './UpdateUser-Modal';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import { defultClientUser } from '../data';

// src/staticData.js

 const mockUserData = [
  {
    id: 1,
    first_name: 'Smit',
    email: 'smitmnasit@gmail.com',
    roles: [{ name: 'admin' }],
    is_active: 1,
    mail_notification: 1,
  },
  {
    id: 2,
    first_name: 'krish',
    email: 'mowiva7491@jofuso.com',
    roles: [{ name: 'manager' }],
    is_active: 1,
    mail_notification: 0,
  },
];

 const mockRoleData = [
  { id: 1, name: 'admin' },
  { id: 2, name: 'manager' },
];

const ListTable = ({ show, setShow, loading, handleShow }) => {
  const { SearchBar } = Search;
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [roleData, setRoleData] = useState(mockRoleData); // Use static role data
  const [data, setData] = useState(defultClientUser); // Use static user data

  const handleUpdateClose = () => setUpdateShow(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true);
  };
  const handleUpdateShow = (id, item) => {
    setItemId(id);
    setUserRole(item);
    setUpdateShow(true);
  };
  const handleClose = () => setShow(false);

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
      dataField: 'roles',
      text: 'Account type',
      formatter: (_, item) => (
        <span className='text-capitalize'>
          {item?.roles ? item.roles[0]?.name?.replaceAll('_', ' ') : '-'}
        </span>
      ),
    },
    {
      dataField: 'is_active',
      text: 'Status',
      formatter: (_, item) => (
        <span>
          {item?.is_active === 3 ? (
            <span className='status-btn pending'>Pending</span>
          ) : (
            <button
              className={item?.is_active === 1 ? 'status-btn active' : 'status-btn deactive'}
            >
              {item?.is_active === 1 ? 'Active' : 'Deactive'}
            </button>
          )}
        </span>
      ),
    },
    {
      text: 'Action',
      formatter: (_, item) => (
        <div className='text-nowrap project-btn'>
          <button
            className="me-2 p-1 text-primary"
            style={{ border: 0 }}
            onClick={() => handleUpdateShow(item?.id, item)}
          >
            <i className="ri-pencil-fill font-size-16"></i>
          </button>
          <button
            className="text-danger p-1"
            style={{ border: 0 }}
            onClick={() => handleShowDelete(item?.id)}
          >
            <i className="ri-delete-bin-5-fill font-size-16"></i>
          </button>
        </div>
      ),
    },
  ];

  const tableId = 'usermanagement';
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
              <h5 className="g-title mb-3">Users</h5>
              <div className='title-list-block'>
                <div className='searchbar-block'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm ms-auto"  onClick={handleShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add Users
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable 
                  {...props.baseProps}
                  pagination={pagination}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      {/* Modals */}
      <Modal className="add-user-modal" show={show} onHide={handleClose} centered fullscreen fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Users Team</h4>
                <div className='close-icon' onClick={handleClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <AddUserModalList setShow={setShow} fetchUserList={() => setData(defultClientUser)} roleLoading={false} roleData={roleData} />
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
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Update Users</h4>
                <div className='close-icon' onClick={handleUpdateClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <UpdateUserModalList 
                setUpdateShow={setUpdateShow} 
                fetchUserList={() => setData(defultClientUser)} 
                userRole={userRole} 
                roleData={roleData} 
              />
            </div>
          </div>
        </div>
      </Modal>
      <DeleteModal
         size={'md'}
         show={showDelete}
         onHide={handleCloseDelete}
         btnComponent={<button type="button"  className="btn btn-danger btn-sm">
           Yes, delete it!
         </button>}
      />
    </>
  );
};

export default ListTable;
