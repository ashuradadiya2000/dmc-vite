import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import AddAuthorModal from './AddAuthor';
import UpdateAuthorModal from './UpdateAuthor';
import { DeleteAuthors } from '../../../services/blog-author';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, getPagination } from '../../../helper';
import ReadMore from '../../../components/read-more';

const ListTable = ({ data, fetchGoogleAuthorsList, loading }) => {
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

  const handleDeleteAuthor = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await DeleteAuthors(itemId);
      if (status === 200) {
        setShowDelete(false);
        await fetchGoogleAuthorsList(data?.data);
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
      dataField: 'name',
      text: 'Authors Name',
      headerStyle: () => {
        return { minWidth: 200 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.name ? item?.name : '-'}</>
        )
      },
    },
    {
      dataField: 'desc',
      text: 'Description',
      formatter: (_, item) => {
        return (
          <>{item?.desc ? <ReadMore text={item?.desc} maxLength={50} /> : '-'}</>
        )
      },
    },
    {
      dataField: 'image_url',
      text: 'Image',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.image_url ? <img src={item?.image_url} className='blog-images' title={item?.title} alt={item?.title} /> : '-'}</>
        )
      },
    },
    {
      text: 'Action',
      headerStyle: () => {
        return { minWidth: 100 };
      },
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

  const tableId = 'author';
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
                <h4 className="g-title">Author Details</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShow} >
                    <i className="ri-add-line align-middle me-2"></i> Add Author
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
      <Modal className="add-features-modal" size={'lg'} show={show} onHide={handleClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Add Author </h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <AddAuthorModal setShow={setShow} fetchGoogleAuthorsList={fetchGoogleAuthorsList} />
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
            <h5 className="modal-title"> Update Author </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateAuthorModal
            fetchGoogleAuthorsList={fetchGoogleAuthorsList}
            setUpdateShow={setUpdateShow}
            itemId={itemId}
          />
        </>
      </Modal>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="author"
        btnComponent={<button type="button" onClick={handleDeleteAuthor} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
