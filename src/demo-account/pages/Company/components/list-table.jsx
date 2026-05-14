import React from 'react';
import CustomTable from '../../../../components/table';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import TablePagination from '../../../../components/table/table-pagination';
import logo_urlstatic from '../../../../assets/images/audit-suggestions.png';
import { useSelector } from 'react-redux';
import { companyData } from '../data';

const ListTable = ({ handleShowUpdate, handleShowAdd, loading, handleShowDelete }) => {
  const { SearchBar } = Search;
  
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
        return <span className='text-capitalize'>{item?.name}</span>;
      },
    },
    {
      dataField: 'email',
      text: 'Email',
      formatter: (_, item) => {
        return <Link to={`mailto:${item?.email}`}>{item?.email}</Link>;
      },
    },
    {
      dataField: 'phone',
      text: 'Contact',
      formatter: (_, item) => {
        return <span><i className="ri-phone-fill gicon"></i> {item?.phone}</span>;
      },
    },
    {
      dataField: 'logo_url',
      text: 'Logo',
      formatter: (_, item) => {
        return <img src={logo_urlstatic} alt="logo" className="gtl" />;
      },
    },
    {
      dataField: 'country',
      text: 'Country',
      formatter: (_, item) => {
        return <span className='text-nowrap'>{item?.country?.name}</span>;
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className='d-flex'>
            <button 
              className="me-2 p-1 text-primary"
              onClick={() => handleShowUpdate(item?.id)}
              style={{ border: 0 }}
            >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1" 
              onClick={() => handleShowDelete(item?.id, item?.name)} 
              style={{ border: 0 }}
            >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    }
  ];

  const tableId = 'company';
  const { pagination } = TablePagination(companyData, tableId, 50);

  return (
    <ToolkitProvider
      bootstrap4
      keyField="id"
      data={companyData}
      columns={columns}
      search
    >
      {
        props => (
          <>
            <div className='title-list-block'>
              <h4 className="g-title">Company/Partner Details</h4>
              <div className='searchbar-block'>
                <SearchBar {...props.searchProps} />
              </div>
              <div className='action-btn'>
                <button type="button" className="btn btn-primary btn-sm" 
                  onClick={handleShowAdd}>
                  <i className="ri-add-line align-middle me-2"></i> Add Company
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
  );
};

export default ListTable;
