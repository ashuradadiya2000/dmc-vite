import React from 'react';
import CustomTable from '../../../../../components/table';
import { Link } from 'react-router-dom';
import TablePagination from '../../../../../components/table/table-pagination';
import { getPagination } from '../../../../../helper';

const FooterLinkList = ({ data }) => {

  const columns = [
    {
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
      headerStyle: () => {
        return { width: 40, minWidth: 40 };
      },
    },
    {
      text: 'Link',
      formatter: (_, item) => {
        return (
          <>
            <span className='blue'>{item[0]}</span><Link to={item[0]} className='ri-link font-size-14 ms-1' target='_blank' style={{ cursor: "pointer" }}></Link>
          </>
        );
      },
    },
    {
      text: 'Anchor Name',
      formatter: (_, item) => {
        return (
          <>
            {item[1] ? item[1] : '-'}
          </>
        );
      },
    },
    {
      text: 'Status code',
      formatter: (_, item) => {
        return (
          <>
            {item[2] ? item[2] : '-'}
          </>
        );
      },
    },
  ];

  const tableId = 'footerlink';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <div className="gtable mb-4">
        <CustomTable
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          pagination={getPagination(data, pagination)}
          noDataIndication={data?.length == "0" || data?.length == 0 ? 'No Data Found' : ''}
        />
      </div>
    </>
  )
}

export default FooterLinkList
