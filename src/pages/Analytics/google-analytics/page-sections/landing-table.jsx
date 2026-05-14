import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../components/table';
import moment from 'moment';
import { GaLandingPage } from '../../../../services/google-analytics';
import { Spinner } from 'react-bootstrap';
import { analyticsCalculation, convertSecondsToMinutes, formatCash, getPagination, numericSortFunc, renderDuration } from '../../../../helper';
import TablePagination from '../../../../components/table/table-pagination';
import { useParams } from 'react-router-dom';
import getSymbolFromCurrency from 'currency-symbol-map';

const LandingTableList = ({ dateList, propertiesId }) => {
  const { id } = useParams();
  const [loadingData, setLoadingData] = useState(false);
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const [currency, setCurrency] = useState('');
  const google_property_id = localStorage.getItem('google_property_id');

  useEffect(() => {
    if (google_property_id) {
      GoogleLandingGroup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  const GoogleLandingGroup = async () => {
    setCurrentList([]);
    try {
      if (propertiesId) {
        setLoadingData(true);
        const formData = new FormData();
        formData.append('propertyId', google_property_id);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaLandingPage(formData);
        if (status === 200) {
          setCurrency(data?.data?.currencyCode)
          // toast.success(data?.message);
          const currentList = data?.data?.currentLandingPage && Object.entries(data?.data?.currentLandingPage)?.map(([currentData, values]) => {
            return {
              currentData,
              ...values
            };
          });
          setCurrentList(currentList);
          const preDataList = data?.data?.preLandingPage && Object.entries(data?.data?.preLandingPage)?.map(([preData, values]) => {
            return {
              preData,
              ...values
            };
          });
          setPreList(preDataList);
        }
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);
       
      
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
          <>{renderDuration(item?.averageSessionDuration) ?? '0s'}</>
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
          pagination={getPagination(currentList, pagination)}
          loading={loadingData}
        />
      </div>
    </div>
  )
}

export default LandingTableList
