import React from 'react';
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import { formatCash, numericSortFunc } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import moment from 'moment';
import dateData from '../json/dates-table-data.json';

const DatesList = () => {
  const data = dateData; 
  const loading = false; 

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      headerStyle: () => {
        return { minWidth: 50, width: 50 };
      },
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'dimensionType',
      text: 'Date',
      sort: true,
      sortFunc: ((a, b, order) => {
        if (order === 'asc') {
          return a?.localeCompare(b);
        } else {
          return b?.localeCompare(a);
        }
      }),
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.dimensionType ? moment(item?.dimensionType).format('MMM DD, YYYY') : '-'}</span>
        )
      },
    },
    {
      dataField: 'clicks',
      text: 'Url Clicks',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.clicks ? item?.clicks : '-'}</>
        )
      },
    },
    {
      dataField: 'impressions',
      text: 'Impressions',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? formatCash(item?.impressions) : '-'}</>
        )
      },
    },
  ];

  const tableId = 'dates';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <div className='section-block'>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          pagination={pagination}
          loading={loading}
        />
      </div>
    </div>
  )
}

export default DatesList;
