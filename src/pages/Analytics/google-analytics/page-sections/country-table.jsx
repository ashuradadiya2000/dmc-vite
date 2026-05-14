import { formatCash, getPagination, numericSortFunc, renderBounceRate, renderDuration } from '../../../../helper';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import ReactCountryFlag from 'react-country-flag';

const CountryTableList = ({ data, countriesLoading, currency }) => {
  const { getCode } = require('country-list');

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
          <span className='text-nowrap gap-2'>
            <ReactCountryFlag countryCode={getCode(item?.country)} svg title={item?.currentData}
              style={{
                width: "18px",
                height: "18px",
              }}
            />
            {item?.country}
          </span>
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
      dataField: 'bounceRate',
      text: 'Bounce Rate',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{renderBounceRate(item?.bounceRate)} </>
        )
      },
    },
    {
      dataField: 'averageSessionDuration',
      text: 'Avg. Sess. Duration',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{renderDuration(item?.averageSessionDuration) ?? '0s'}</>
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
      dataField: 'totalRevenue',
      text: 'Total Revenue',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.totalRevenue ? <>{getSymbolFromCurrency(currency)}{formatCash(Number(item?.totalRevenue || 0)?.toFixed(1))}</> : '-'}</>
        )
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
          pagination={getPagination(data, pagination)}
          loading={countriesLoading}
        />
      </div>
    </div>
  )
}

export default CountryTableList
