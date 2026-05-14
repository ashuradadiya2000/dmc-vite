import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import AddTokenModal from './AddToken';
import { toast } from 'react-toastify';
import UpdateTokenModal from './UpdateToken';
import { DeleteToken } from '../../../services/google-token';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, getPagination } from '../../../helper';

const ListTable = ({ data, fetchGoogleTokenList, loading }) => {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const handleUpdateClose = () => setUpdateShow(false);
  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const handleClose = () => setShow(false);

  const handleDeleteToken = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await DeleteToken(itemId);
      if (status === 200) {
        setShowDelete(false);
        await fetchGoogleTokenList(data?.data);
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'developer_token',
      text: 'Developer Token',
    },
    {
      dataField: 'client_id',
      text: 'Client ID',
    },
    {
      dataField: 'client_secret',
      text: 'Client Secret',
    },
    {
      dataField: 'adword_acc_id',
      text: 'Adword ID',
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='white-space'>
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

  const tableId = 'token';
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
              <div className='title-list-block card-title-list'>
                <h4 className="g-title">Google</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShow} >
                    <i className="ri-add-line align-middle me-2"></i> Add Token
                  </button>
                </div>
              </div>
              <div className="gtable card-table-block">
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
      <Modal className="add-features-modal" size={'lg'} show={show} onHide={handleClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Add Token </h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <AddTokenModal setShow={setShow} fetchGoogleTokenList={fetchGoogleTokenList} />
        </>
      </Modal>
      <Modal
        className="add-features-modal"
        size={'lg'}
        show={updateShow}
        onHide={handleUpdateClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Token </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateTokenModal
            fetchGoogleTokenList={fetchGoogleTokenList}
            setUpdateShow={setUpdateShow}
            itemId={itemId}
          />
        </>
      </Modal>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="Token"
        btnComponent={<button type="button" onClick={handleDeleteToken} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
