import React from 'react';
import { Spinner } from 'react-bootstrap';
import { formatCash, numericSortFunc } from '../../../../../helper';
import CustomTable from '../../../../../components/table';
import TablePagination from '../../../../../components/table/table-pagination';
import countryData from '../json/country-table-data.json'; 

const CountryTableList = () => {
  const data = countryData; 
  const countriesLoading = false; 

  const formatDuration = (durationInSeconds) => {
    if (!durationInSeconds) return '-';
    const minutes = Math.floor(durationInSeconds / 60);
    const seconds = durationInSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };

  const formatTotalRevenue = (revenue) => {
    return revenue !== undefined ? `₹${Number(revenue).toFixed(1)}` : '-';
  };

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'country',
      text: 'Country',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.country}</span>
        );
      },
    },
    {
      dataField: 'totalUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.totalUsers ? formatCash(item?.totalUsers) : '-'}</>
        );
      },
    },
    {
      dataField: 'sessions',
      text: 'Sessions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.sessions ? formatCash(item?.sessions) : '-'}</>
        );
      },
    },
    {
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.bounceRate ? <>{Number(item?.bounceRate)?.toFixed(1)}%</> : '-'} </>
        );
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Sess. Duration',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return formatDuration(item?.averageSessionDuration);
      },
    },
    {
      dataField: 'conversions',
      text: 'Conversions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.conversions ? item?.conversions : '-'}</>
        );
      },
    },
    {
      dataField: 'eventCount',
      text: 'Event Count',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.eventCount ? formatCash(item?.eventCount) : '-'}</>
        );
      },
    },
    {
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return formatTotalRevenue(item?.totalRevenue);
      },
    }
  ];

  const tableId = 'country';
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
          loading={countriesLoading}
        />
      </div>
    </div>
  );
}

export default CountryTableList;
