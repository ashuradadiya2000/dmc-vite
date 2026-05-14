import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../../components/table';
import { analyticsCalculation, convertSecondsToMinutes, formatCash, numericSortFunc } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import { sourceDataList } from './data';
import getSymbolFromCurrency from 'currency-symbol-map';

const SourceGroupList = () => {
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const [currency, setCurrency] = useState('');

  useEffect(() => {
    if (sourceDataList) {
      setCurrency(sourceDataList?.currencyCode)
      // toast.success(data?.message);
      const currentList = sourceDataList?.currentSourceOrMedium && Object.entries(sourceDataList?.currentSourceOrMedium)?.map(([currentData, values]) => {
        return {
          currentData,
          ...values
        };
      });
      setCurrentList(currentList);
      const preDataList = sourceDataList?.preSourceOrMedium && Object.entries(sourceDataList?.preSourceOrMedium)?.map(([preData, values]) => {
        return {
          preData,
          ...values
        };
      });
      setPreList(preDataList);
    }
  }, []);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  };

  const formatRevenue = (revenue) => {
    return `₹${Number(revenue)?.toFixed(1)}`;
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
      dataField: 'currentData',
      text: 'Session source',
      formatter: (_, item) => {
        return (
          <>{item?.currentData}</>
        )
      },
    },
    {
      dataField: 'activeUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.activeUsers ? formatCash(item?.activeUsers) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.activeUsers == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.activeUsers, perValue?.activeUsers) == 0 ? '-' : <>
                <span className="rate">
                  {item?.activeUsers && perValue?.activeUsers &&
                    <i className={analyticsCalculation(item?.activeUsers, perValue?.activeUsers) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.activeUsers, perValue?.activeUsers)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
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
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.sessions == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.sessions, perValue?.sessions) == 0 ? '-' : <>
                <span className="rate">
                  {item?.sessions && perValue?.sessions &&
                    <i className={analyticsCalculation(item?.sessions, perValue?.sessions) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.sessions, perValue?.sessions)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Session..',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.averageSessionDuration ? convertSecondsToMinutes(item?.averageSessionDuration) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.averageSessionDuration == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) == 0 ? '-' : <>
                <span className="rate">
                  {item?.averageSessionDuration && perValue?.averageSessionDuration &&
                    <i className={analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'conversions',
      text: 'Conversions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.conversions ? formatCash(item?.conversions) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.conversions == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.conversions, perValue?.conversions) == 0 ? '-' : <>
                <span className="rate">
                  {item?.conversions && perValue?.conversions &&
                    <i className={analyticsCalculation(item?.conversions, perValue?.conversions) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.conversions, perValue?.conversions)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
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
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.eventCount == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.eventCount, perValue?.eventCount) == 0 ? '-' : <>
                <span className="rate">
                  {item?.eventCount && perValue?.eventCount &&
                    <i className={analyticsCalculation(item?.eventCount, perValue?.eventCount) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.eventCount, perValue?.eventCount)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.totalRevenue ? <>{getSymbolFromCurrency(currency)}{formatCash(Number(item?.totalRevenue || 0)?.toFixed(1))}</> : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.totalRevenue == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) == 0 ? '-' : <>
                <span className="rate">
                  {item?.totalRevenue && perValue?.totalRevenue &&
                    <i className={analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
  ];

  const { pagination } = TablePagination(currentList, 'sourceTable', 10);
  return (
    <div className='section-block scroll-block' id='session'>
      <div className='title-section'>
        <h2>Session Source</h2>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={currentList || []}
          columns={columns}
          pagination={pagination}
          noDataIndication='No results found'
        />
      </div>
    </div>
  );
};

export default SourceGroupList;
