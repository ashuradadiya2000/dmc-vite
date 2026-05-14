import React from 'react';
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import { formatCash, numericSortFunc } from '../../../../../helper';
import { Link } from 'react-router-dom';
import TablePagination from '../../../../../components/table/table-pagination';
import topLandingData from '../json/landing-table-data.json'; 

const TopLandingList = () => {
  const loading = false;
  const data = topLandingData;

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
      text: 'Landing Page',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap blue'>
            {item?.dimensionType ? item?.dimensionType : '-'}
            <Link to={item?.dimensionType} target='_blank' style={{ cursor: "pointer" }} className='ms-1'>
              <i className="ri-link font-size-14"></i>
            </Link>
          </span>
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
    {
      dataField: 'ctr',
      text: 'URL CTR',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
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
        return { maxWidth: 200, minWidth: 100 };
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

  const tableId = 'toppages';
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

export default TopLandingList;
