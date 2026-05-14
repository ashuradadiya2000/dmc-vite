import React from 'react';
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import { formatCash, numericSortFunc } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import topQueriesData from '../json/query-table-data.json';

const TopQueriesList = () => {
  const loading = false; 
  const data = topQueriesData; 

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
      text: 'Query',
      formatter: (_, item) => {
        return (
          <span className='query-title'>{item?.dimensionType ? item?.dimensionType : '-'}</span>
        )
      },
    },
    {
      dataField: 'clicks',
      text: 'Url Clicks',
      headerStyle: () => {
        return { width: 200, minWidth: 100 };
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
        return { width: 200, minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? formatCash(item?.impressions) : '-'}</>
        )
      },
    },
    {
      dataField: 'ctr',
      text: 'URL CTR',
      headerStyle: () => {
        return { width: 200, minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.ctr ? <>{item?.ctr?.toFixed(1)}%</> : '-'}</>
        )
      },
    },
    {
      dataField: 'position',
      text: 'Avg. Position',
      headerStyle: () => {
        return { width: 200, minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.position ? item?.position?.toFixed(1) : '-'}</>
        )
      },
    },
  ];

  const defaultSorted = [
    {
      dataField: 'clicks',
      order: 'desc'
    },
    {
      dataField: 'impressions',
      order: 'desc'
    },
  ];
  
  const tableId = 'query';
  const { pagination } = TablePagination(data, tableId, 10);
  
  return (
    <div className='section-block'>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          defaultSorted={defaultSorted}
          pagination={pagination}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default TopQueriesList;
