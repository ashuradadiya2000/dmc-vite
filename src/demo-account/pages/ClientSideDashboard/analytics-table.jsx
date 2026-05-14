import React, { useEffect, useState } from 'react';
import { analyticsCalculation, formatCash, numericSortFunc } from '../../../helper';
import CustomTable from '../../../components/table';
import TablePagination from '../../../components/table/table-pagination';
import { Spinner } from 'react-bootstrap';
import analyticsData from '../ClientSideDashboard/json/analytics-table.json'; 

const AnalyticsTable = () => {
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    loadStaticData(); 
  }, []);

  const loadStaticData = () => {
    try {
      const currentList = analyticsData.currentDefaultChannelGroup
        ? Object.entries(analyticsData.currentDefaultChannelGroup).map(([currentData, values]) => ({
            currentData,
            ...values
          }))
        : [];

      const preList = analyticsData.preDefaultChannelGroup
        ? Object.entries(analyticsData.preDefaultChannelGroup).map(([preData, values]) => ({
            preData,
            ...values
          }))
        : [];

      setCurrentList(currentList);
      setPreList(preList);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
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
      text: 'Session Default Channel Group',
      formatter: (_, item) => <>{item?.currentData}</>,
    },
    {
      dataField: 'totalUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => <>{item?.totalUsers ? formatCash(item?.totalUsers) : '-'}</>,
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return perValue?.totalUsers == 0 ? '0%' : (
          <>
            {analyticsCalculation(item?.totalUsers, perValue?.totalUsers) == 0 ? '-' : (
              <span className="rate">
                {item?.totalUsers && perValue?.totalUsers &&
                  <i className={analyticsCalculation(item?.totalUsers, perValue?.totalUsers) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                {Math.abs(analyticsCalculation(item?.totalUsers, perValue?.totalUsers)) + '%'}
              </span>
            )}
          </>
        );
      },
    },
    {
      dataField: 'sessions',
      text: 'Sessions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => <>{item?.sessions ? formatCash(item?.sessions) : '-'}</>,
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return perValue?.sessions == 0 ? '0%' : (
          <>
            {analyticsCalculation(item?.sessions, perValue?.sessions) == 0 ? '-' : (
              <span className="rate">
                {item?.sessions && perValue?.sessions &&
                  <i className={analyticsCalculation(item?.sessions, perValue?.sessions) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                {Math.abs(analyticsCalculation(item?.sessions, perValue?.sessions)) + '%'}
              </span>
            )}
          </>
        );
      },
    },
    {
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => <>{item?.bounceRate ? Number(item?.bounceRate)?.toFixed(1) : '-'}</>,
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return Number(perValue?.bounceRate) == 0 ? '0%' : (
          <>
            {analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) == 0 ? '-' : (
              <span className="rate">
                {Number(item?.bounceRate) && Number(perValue?.bounceRate) &&
                  <i className={analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                {Math.abs(analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate))) + '%'}
              </span>
            )}
          </>
        );
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Session Duration',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => <>{item?.averageSessionDuration ? Number(item?.averageSessionDuration)?.toFixed(1) : '-'}</>,
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return perValue?.averageSessionDuration == 0 ? '0%' : (
          <>
            {analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) == 0 ? '-' : (
              <span className="rate">
                {item?.averageSessionDuration && perValue?.averageSessionDuration &&
                  <i className={analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                {Math.abs(analyticsCalculation(item?.averageSessionDuration, perValue?.averageSessionDuration)) + '%'}
              </span>
            )}
          </>
        );
      },
    },
    {
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => <>{item?.totalRevenue ? Number(item?.totalRevenue || 0)?.toFixed(1) : '-'}</>,
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return perValue?.totalRevenue == 0 ? '0%' : (
          <>
            {analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) == 0 ? '-' : (
              <span className="rate">
                {item?.totalRevenue && perValue?.totalRevenue &&
                  <i className={analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                {Math.abs(analyticsCalculation(item?.totalRevenue, perValue?.totalRevenue)) + '%'}
              </span>
            )}
          </>
        );
      },
    },
  ];

  const tableId = 'channel';
  const { pagination } = TablePagination(currentList, tableId, 10);

  return (
    <div className='card mb-0'>
      <div className='title-text'>
        <h6 className='mb-0'>Google Analytics Overview</h6>
      </div>
      <div className='card-body p-3'>
        <div className='gtable'>
          <CustomTable
            bootstrap4
            keyField="id"
            data={currentList || []}
            columns={columns}
            pagination={pagination}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTable;
