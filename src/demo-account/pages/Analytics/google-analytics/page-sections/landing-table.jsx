import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import { analyticsCalculation, convertSecondsToMinutes, formatCash, numericSortFunc } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import { TopLandingPageData } from './data';
import getSymbolFromCurrency from 'currency-symbol-map';

const LandingTableList = () => {
  const [loadingData] = useState(false);
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const [currency, setCurrency] = useState('');

  useEffect(() => {
    if (TopLandingPageData) {
      setCurrency(TopLandingPageData?.currencyCode)
      // toast.success(data?.message);
      const currentList = TopLandingPageData?.currentLandingPage && Object.entries(TopLandingPageData?.currentLandingPage)?.map(([currentData, values]) => {
        return {
          currentData,
          ...values
        };
      });
      setCurrentList(currentList);
      const preDataList = TopLandingPageData?.preLandingPage && Object.entries(TopLandingPageData?.preLandingPage)?.map(([preData, values]) => {
        return {
          preData,
          ...values
        };
      });
      setPreList(preDataList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [TopLandingPageData]);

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
      text: 'Landing page',
      formatter: (_, item) => {
        return (
          <>{item?.currentData}</>
        )
      },
    },
    {
      dataField: 'screenPageViews',
      text: 'Views',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.screenPageViews ? formatCash(item?.screenPageViews) : '-'}</>
        )
      },
    },
    {
      dataField: 'screenPageViews',
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.screenPageViews == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.screenPageViews, perValue?.screenPageViews) == 0 ? '-' : <>
                <span className="rate">
                  {item?.screenPageViews && perValue?.screenPageViews &&
                    <i className={analyticsCalculation(item?.screenPageViews, perValue?.screenPageViews) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.screenPageViews, perValue?.screenPageViews)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'screenPageViewsPerUser',
      text: 'Views per user',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.screenPageViewsPerUser ? <>{Number(item?.screenPageViewsPerUser)?.toFixed(1)}</> : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.screenPageViewsPerUser == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.screenPageViewsPerUser, perValue?.screenPageViewsPerUser) == 0 ? '-' : <>
                <span className="rate">
                  {item?.screenPageViewsPerUser && perValue?.screenPageViewsPerUser &&
                    <i className={analyticsCalculation(item?.screenPageViewsPerUser, perValue?.screenPageViewsPerUser) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.screenPageViewsPerUser, perValue?.screenPageViewsPerUser)) + '%'}</span>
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
          <>{item?.averageSessionDuration ? <>{convertSecondsToMinutes(item?.averageSessionDuration)}</> : '-'}</>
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
          <>{item?.conversions ? item?.conversions : '-'}</>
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

  const tableId = 'landing';
  const { pagination } = TablePagination(currentList, tableId, 10);

  return (
    <div className='section-block scroll-block' id='landing'>
      <div className='title-section'>
        <h2>Top Landing Page</h2>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={currentList || []}
          columns={columns}
          pagination={pagination}
          loading={loadingData}
        />
      </div>
    </div>
  );
}

export default LandingTableList;
