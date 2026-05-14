import React from 'react';
import CustomTable from '../../../components/table';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link } from 'react-router-dom';
import TablePagination from '../../../components/table/table-pagination';
import { useSelector } from 'react-redux';
import { CommonSearchBar, getPagination } from '../../../helper';

const ListTable = ({ data, handleShowUpdate, handleShowAdd, loading, handleShowDelete }) => {
  const { userInfo } = useSelector((state) => state);
  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'name',
      text: 'Company name',
      formatter: (_, item) => {
        return (
          <span className='text-capitalize'>{item?.name}</span>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
      formatter: (_, item) => {
        return (
          <><Link to={`mailto:${item?.email}`}>{item?.email} </Link></>
        );
      },
    },
    {
      dataField: 'phone',
      text: 'Contact',
      formatter: (_, item) => {
        return (
          <span><i className="ri-phone-fill gicon"></i> {item?.phone}</span>
        );
      },
    },
    {
      dataField: 'logo_url',
      text: 'Logo',
      formatter: (_, item) => {
        return (
          <>{item?.logo ? <img src={item?.logo_url} alt="logo" className="gtl" /> : '-'}</>
        );
      },
    },
    {
      dataField: 'country',
      text: 'Country',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.country?.name}</span>
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className='d-flex'>
            <button className="me-2 p-1 text-primary" disabled={userInfo?.userInfo?.is_active == 0 || userInfo?.userInfo?.is_active == 3} onClick={() => handleShowUpdate(item?.id)} style={{ border: 0 }} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1" disabled={userInfo?.userInfo?.is_active == 0 || userInfo?.userInfo?.is_active == 3} onClick={() => handleShowDelete(item?.id, item?.name)} style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'company';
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
                <h4 className="g-title">Company/Partner Details</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm" disabled={userInfo?.userInfo?.is_active == 0 || userInfo?.userInfo?.is_active == 3} onClick={handleShowAdd} >
                    <i className="ri-add-line align-middle me-2"></i> Add Company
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
    </>
  );
};

export default ListTable;
