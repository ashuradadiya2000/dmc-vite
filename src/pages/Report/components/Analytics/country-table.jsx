import { convertSecondsToMinutes, formatCash, getPagination, numericSortFunc, transformObjectToList } from '../../../../helper';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useEffect, useState } from 'react';
import { isVisible } from '../../data';
import CounterUserChart from '../../../Analytics/google-analytics/page-sections/components/Charts/countryuser-chart';
import CounterMapChart from '../../../Analytics/google-analytics/page-sections/components/Charts/countrymap-chart';

const CountryTableList = ({ data, currentItem, loading, }) => {
  const [currentList, setCurrentList] = useState([]);

  useEffect(() => {
    if (data) {
      const currentData = transformObjectToList(data?.currentCountries, 'country');
      setCurrentList(currentData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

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
        )
      },
    },
    {
      dataField: 'totalUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'totalUsers'),
      formatter: (_, item) => {
        return (
          <>{item?.totalUsers ? formatCash(item?.totalUsers) : '-'}</>
        )
      },
    },
    {
      dataField: 'sessions',
      text: 'Sessions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'sessions'),
      formatter: (_, item) => {
        return (
          <>{item?.sessions ? formatCash(item?.sessions) : '-'}</>
        )
      },
    },
    {
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'bounceRate'),
      formatter: (_, item) => {
        return (
          <>{item?.bounceRate ? <>{Number(item?.bounceRate * 100)?.toFixed(1)}%</> : '-'} </>
        )
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Sess. Duration',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'averageSessionDuration'),
      formatter: (_, item) => {
        return (
          <>{item?.averageSessionDuration ? convertSecondsToMinutes(item?.averageSessionDuration) : '-'}</>
        )
      },
    },
    {
      dataField: 'conversions',
      text: 'Conversions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'conversions'),
      formatter: (_, item) => {
        return (
          <>{item?.conversions ? item?.conversions : '-'}</>
        )
      },
    },
    {
      dataField: 'eventCount',
      text: 'Event Count',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'eventCount'),
      formatter: (_, item) => {
        return (
          <>{item?.eventCount ? formatCash(item?.eventCount) : '-'}</>
        )
      },
    },
    {
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: !isVisible(currentItem?.metric, 'totalRevenue'),
      formatter: (_, item) => {
        return (
          <>{item?.totalRevenue ? <>{getSymbolFromCurrency(data?.currencyCode)}{formatCash(Number(item?.totalRevenue || 0)?.toFixed(1))}</> : '-'}</>
        )
      },
    }
  ];
  const tableId = 'report_country';
  const { pagination } = TablePagination(currentList, tableId, 10);
  return (
    <>
      {currentItem?.show_charts === true && <div className='row g-3 mb-4'>
        <div className='col-lg-6'>
          <CounterUserChart
            countriesList={currentList}
            countriesLoading={loading}
            height={420}
          />
        </div>
        <div className='col-lg-6'>
          <CounterMapChart
            countriesList={currentList}
            countriesLoading={loading}
          />
        </div>
      </div>
      }
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={currentList || []}
          columns={columns}
          pagination={getPagination(currentList, pagination)}
          loading={loading}
        />
      </div>
    </>
  )
}

export default CountryTableList
