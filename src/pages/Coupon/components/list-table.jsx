import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import AddCouponModal from './AddCoupon';
import moment from 'moment';
import { CouponStatus, DeleteCoupons } from '../../../services/coupon';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, errorToast, getPagination } from '../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';

const ListTable = ({ data, fetchCouponList, loading, searchValue, handleSearchChange, setSearchValue, setColumnValue, setSortValue }) => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const handleShow = () => {
    setShow(true);
    setSearchValue(null);
  };
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const handleClose = () => setShow(false);

  const handleDeleteToken = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await DeleteCoupons(itemId);
      if (status === 200) {
        await fetchCouponList(data?.data);
        setShowDelete(false);
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      toast.error(data?.message);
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
      text: 'Coupon Name',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
    },
    {
      dataField: 'coupon_code',
      text: 'Coupon code',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
    },
    {
      dataField: 'percent_off',
      text: 'Coupon percentage',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
    },
    {
      dataField: 'redeem_by',
      text: 'redeem by',
      sort: true,
      formatter: (_, item) => {
        return (
          <>{item?.redeem_by ? (<span> {moment(item?.redeem_by).format("YYYY-MM-DD")} </span>) : ("-")}</>
        )
      },
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='white-space'>
            <button className="text-danger p-1" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const handleCouponStatus = async () => {
    try {
      const { data, status } = await CouponStatus();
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

  const tableId = 'coupon';
  const { pagination } = TablePagination(data?.data, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data?.data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block card-title-list'>
                <h4 className="g-title">Coupon</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                {role == "super_admin" &&
                  <div className='status-block text-start'>
                    <div className='status-item'>
                      <h6 className="m-0 me-3">Coupon Discount</h6>
                      <div className="form-check form-switch custom-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id="Status"
                          checked={userInfo?.is_coupon == 1 ? true : false}
                          onChange={() => handleCouponStatus()}
                        />
                        <label className="form-check-label" htmlFor="Status">
                          {userInfo?.is_coupon == 1 ? 'Unable' : 'Disable'}
                        </label>
                      </div>
                    </div>
                  </div>
                }
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShow} >
                    <i className="ri-add-line align-middle me-2"></i> Add Coupon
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
      <Modal backdrop="static" keyboard={false} className="add-features-modal" size={'md'} show={show} onHide={handleClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Add Coupon </h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <AddCouponModal setShow={setShow} fetchCouponList={fetchCouponList} />
        </>
      </Modal>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="Coupon"
        btnComponent={<button type="button" onClick={handleDeleteToken} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
