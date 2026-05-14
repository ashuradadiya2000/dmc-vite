import { useEffect, useState } from 'react';
import CustomTable from '../../../../components/table';
import moment from 'moment';
import { GaSourceMedium } from '../../../../services/google-analytics';
import { analyticsCalculation, convertSecondsToMinutes, formatCash, getPagination, numericSortFunc } from '../../../../helper';
import TablePagination from '../../../../components/table/table-pagination';
import { useParams } from 'react-router-dom';
import getSymbolFromCurrency from 'currency-symbol-map';

const SourceGroupList = ({ dateList, propertiesId }) => {
  const { id } = useParams();
  const [loadingData, setLoadingData] = useState(false);
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const google_property_id = localStorage.getItem('google_property_id');
  const [currency, setCurrency] = useState('');

  useEffect(() => {
    if (google_property_id) {
      GoogleSource();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  const GoogleSource = async () => {
    setCurrentList([]);
    try {
      if (propertiesId) {
        setLoadingData(true);
        const formData = new FormData();
        formData.append('propertyId', google_property_id);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaSourceMedium(formData);
        if (status === 200) {
          setCurrency(data?.data?.currencyCode)
          // toast.success(data?.message);
          const currentList = data?.data?.currentSourceOrMedium && Object.entries(data?.data?.currentSourceOrMedium)?.map(([currentData, values]) => {
            return {
              currentData,
              ...values
            };
          });
          setCurrentList(currentList);
          const preDataList = data?.data?.preSourceOrMedium && Object.entries(data?.data?.preSourceOrMedium)?.map(([preData, values]) => {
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
      text: 'Session source',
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
  const tableId = 'source';
  const { pagination } = TablePagination(currentList, tableId, 10);
  return (
    <div className='section-block scroll-block' id='session'>
      <div className='title-section'>
        <h2>Session Source/Medium</h2>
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

export default SourceGroupList
