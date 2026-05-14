import React, { useEffect, useState } from 'react'
import { analyticsCalculation, convertSecondsToMinutes, formatCash, numericSortFunc, LoadingMessage, errorToast } from '../../helper';
import CustomTable from '../../components/table';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import TablePagination from '../../components/table/table-pagination';
import { GaChannelGroup } from '../../services/google-analytics';
import getSymbolFromCurrency from 'currency-symbol-map';
import { PlanAccessImage, NodataImage, UpgradePlanImage, DashboardViewBtn } from '../../components/icons/icons';

const AnalyticsTable = ({ dateList, ga4PropertiesId, connectionFlag }) => {
  const { id } = useParams();
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState('');
  const reporting = localStorage.getItem('ga_or_gsc');
  const [expireToken, setExpireToken] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    setCurrentList([])
    if (ga4PropertiesId) {
      GoogleChannelGroup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, ga4PropertiesId]);

  const GoogleChannelGroup = async () => {
    try {
      if (ga4PropertiesId) {
        setExpireToken('')
        setLoading(true);
        const formData = new FormData();
        formData.append('propertyId', ga4PropertiesId);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaChannelGroup(formData);
        if (status === 200) {
          setCurrency(data?.data?.currencyCode)
          // toast.success(data?.message);
          const currentList = data?.data?.currentDefaultChannelGroup && Object.entries(data?.data?.currentDefaultChannelGroup)?.map(([currentData, values]) => {
            return {
              currentData,
              ...values
            };
          });
          setCurrentList(currentList);
          const preDefaultList = data?.data?.preDefaultChannelGroup && Object.entries(data?.data?.preDefaultChannelGroup)?.map(([preData, values]) => {
            return {
              preData,
              ...values
            };
          });
          setPreList(preDefaultList);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.data?.tokenRevoked) {
        setExpireToken(error?.response?.data)
      } else if (error?.response?.status !== 401) {
        setErrorMessage(error?.response?.data?.message);
      }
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
      formatter: (_, item) => {
        return (
          <>{item?.currentData}</>
        )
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
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.totalUsers == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.totalUsers, perValue?.totalUsers) == 0 ? '-' : <>
                <span className="rate">
                  {item?.totalUsers && perValue?.totalUsers &&
                    <i className={analyticsCalculation(item?.totalUsers, perValue?.totalUsers) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.totalUsers, perValue?.totalUsers)) + '%'}</span>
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
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.bounceRate ? <>{Number(item?.bounceRate * 100)?.toFixed(1)}</> : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {Number(perValue?.bounceRate) == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) == 0 ? '-' : <>
                <span className="rate">
                  {Number(item?.bounceRate) && Number(perValue?.bounceRate) &&
                    <i className={analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate)) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(Number(item?.bounceRate), Number(perValue?.bounceRate))) + '%'}</span>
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
  const tableId = 'channel';
  const { pagination } = TablePagination(currentList, tableId, 10);

  return (
    <>
      <div className='card mb-0'>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>google analytics overview</h6>
          <DashboardViewBtn name='google-analytics' />
        </div>
        <div className='card-body p-3'>
          {errorMessage ? <div className="nodata-found text-danger">{errorMessage}</div> : loading ? <LoadingMessage className="page-loading" /> : reporting === 'false' ? <UpgradePlanImage /> : ga4PropertiesId === null ? <PlanAccessImage name='google-console' /> : connectionFlag?.is_ga4 == 1 ? <>{currentList?.length > 0 ? <div className='gtable'>
            <CustomTable
              bootstrap4
              keyField="id"
              data={currentList || []}
              columns={columns}
              pagination={currentList?.length > 10 ? pagination : ''}
              loading={loading}
            />
          </div> : expireToken?.tokenRevoked === true ? <div className="nodata-found text-danger">{expireToken?.message}</div> : <NodataImage />}
          </> : <PlanAccessImage name='google-analytics' />}
        </div>
      </div>
    </>
  )
}

export default AnalyticsTable
