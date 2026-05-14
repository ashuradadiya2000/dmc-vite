import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../../components/table';
import { analyticsCalculation, formatCash, numericSortFunc } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import channelGroupData from '../json/channel-group-data.json';

const ChannelGroupList = () => {
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);

  useEffect(() => {
    setCurrentList(channelGroupData.currentList);
    setPreList(channelGroupData.preList);
  }, []);

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      formatter: (cell, row, rowIndex) => {
        return rowIndex + 1;
      },
    },
    {
      dataField: 'currentData',
      text: 'Session Default Channel Group',
      formatter: (_, item) => {
        return <>{item?.currentData}</>;
      },
    },
    {
      dataField: 'totalUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return <>{item?.totalUsers ? formatCash(item?.totalUsers) : '-'}</>;
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.totalUsers === 0 ? '0%' : <>
              {analyticsCalculation(item?.totalUsers, perValue?.totalUsers) === 0 ? '-' : <>
                <span className="rate">
                  {item?.totalUsers && perValue?.totalUsers &&
                    <i className={analyticsCalculation(item?.totalUsers, perValue?.totalUsers) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.totalUsers, perValue?.totalUsers)) + '%'}</span>
              </>}
            </>}
          </>
        );
      },
    },
    {
      dataField: 'sessions',
      text: 'Sessions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return <>{item?.sessions ? formatCash(item?.sessions) : '-'}</>;
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.sessions === 0 ? '0%' : <>
              {analyticsCalculation(item?.sessions, perValue?.sessions) === 0 ? '-' : <>
                <span className="rate">
                  {item?.sessions && perValue?.sessions &&
                    <i className={analyticsCalculation(item?.sessions, perValue?.sessions) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.sessions, perValue?.sessions)) + '%'}</span>
              </>}
            </>}
          </>
        );
      },
    },
    {
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return <>{item?.bounceRate ? <>{Number(item?.bounceRate)?.toFixed(1)}</> : '-'}</>;
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {Number(perValue?.bounceRate) === 0 ? '0%' : <>
              {analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) === 0 ? '-' : <>
                <span className="rate">
                  {Number(item?.bounceRate) && Number(perValue?.bounceRate) &&
                    <i className={analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate))) + '%'}</span>
                </>}
            </>}
          </>
        );
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Session..',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        if (!item?.averageSessionDuration) return '-';
    
        const totalSeconds = Number(item.averageSessionDuration);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
    
        return `${minutes}m ${seconds}s`;
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.averageSessionDuration === 0 ? '0%' : <>
              {analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) === 0 ? '-' : <>
                <span className="rate">
                  {item?.averageSessionDuration && perValue?.averageSessionDuration &&
                    <i className={analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration)) + '%'}</span>
                </>}
            </>}
          </>
        );
      },
    },
    {
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        const revenue = item?.totalRevenue;
        return revenue !== undefined ? `₹${Number(revenue).toFixed(1)}` : '-';
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.totalRevenue === 0 ? '0%' : <>
              {analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) === 0 ? '-' : <>
                <span className="rate">
                  {item?.totalRevenue && perValue?.totalRevenue &&
                    <i className={analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue)) + '%'}</span>
                </>}
            </>}
          </>
        );
      },
    },
  ];

  const tableId = 'channel';
  const { pagination } = TablePagination(currentList, tableId, 10);

 
  return (
    <div className='section-block scroll-block' id='channel'>
      <div className='title-section'>
        <h2>Session Default Channel Group</h2>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={currentList || []}
          columns={columns}
          pagination={pagination}
          noDataIndication={'No results found'}
        />
      </div>
    </div>
  );
};

export default ChannelGroupList;
