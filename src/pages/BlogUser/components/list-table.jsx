import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import AddBlogUser from './AddBlog-User';
import { DeleteSubUser } from '../../../services/blog-sub-user';
import UpdateBlogUser from './UpdateBlog-User';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, getPagination } from '../../../helper';

const ListTable = ({ data, fetchBlogUserList, show, setShow, loading, handleShow }) => {
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const handleUpdateClose = () => setUpdateShow(false);

  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true);
  };
  const handleUpdateShow = (id, item) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const handleClose = () => setShow(false);

  const handleDeleteUser = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteSubUser(itemId);
      if (status === 200) {
        setShowDelete(false);
        await fetchBlogUserList(data?.data);
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);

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
      dataField: 'full_name',
      text: 'User Name',
      formatter: (_, item) => {
        return (
          <>
            {item?.full_name ? item?.full_name : ''}
          </>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email Id',
      formatter: (_, item) => {
        return (
          <>
            {item?.email ? item?.email : ''}
          </>
        );
      },
    },
    {
      dataField: 'phone',
      text: 'Phone No.',
      formatter: (_, item) => {
        return (
          <>
            {item?.phone_code ? <>{item?.phone_code?.startsWith('+') ? '' : '+'}{item?.phone_code}</> : ''} {item?.phone ? item?.phone : '-'}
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
            <button className="text-danger p-1" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'blog_user';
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
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm ms-auto" onClick={handleShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add users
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
      <Modal className="add-user-modal" show={show} onHide={handleClose} centered fullscreen={true} fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Add users</h4>
                <div className='close-icon' onClick={handleClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <AddBlogUser setShow={setShow} fetchBlogUserList={fetchBlogUserList} />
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
                  <h4>Update Users</h4>
                  <div className='close-icon' onClick={handleUpdateClose}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <UpdateBlogUser
                  fetchBlogUserList={fetchBlogUserList}
                  itemId={itemId}
                  setUpdateShow={setUpdateShow}
                />
              </div>
            </div>
          </div>
        </>
      </Modal>
      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='User'
        btnComponent={<button type="button" onClick={handleDeleteUser} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
