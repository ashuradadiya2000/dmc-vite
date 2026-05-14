import CustomTable from '../../../../components/table';
import { formatCash, getCountryInfo, getPagination, isArrayValid, numericSortFunc } from '../../../../helper';
import TablePagination from '../../../../components/table/table-pagination';
import ReactCountryFlag from 'react-country-flag';

const TopCountryList = ({ data, loading }) => {
  const countryData = isArrayValid(data)?.map((item) => ({
    ...item,
    ...getCountryInfo(item?.dimensionType),
  }));

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      headerStyle: () => {
        return { minWidth: 50, width: 50 };
      },
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'country',
      text: 'Country',
      formatter: (_, item) => {
        return (
          <span className='country' style={{ gridGap: '8px' }}>{item?.country ? <>
            <ReactCountryFlag countryCode={item?.country_code} svg title={item?.country_code}
              style={{
                width: "18px",
                height: "18px",
              }}
            />
            {item?.country}
          </> : '-'}</span>
        )
      },
    },
    {
      dataField: 'clicks',
      text: 'Url Clicks',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.clicks ? item?.clicks : '-'}</>
        )
      },
    },
    {
      dataField: 'impressions',
      text: 'Impressions',
      // headerStyle: () => {
      //   return { maxWidth: 100,minWidth:100 };
      // },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? formatCash(item?.impressions) : '-'}</>
        )
      },
    },
    {
      dataField: 'ctr',
      text: 'URL CTR',
      // headerStyle: () => {
      //   return { maxWidth: 100,minWidth:100 };
      // },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.ctr ? <>{item?.ctr?.toFixed(1)}%</> : '-'}</>
        )
      },
    },
    {
      dataField: 'position',
      text: 'Avg. Position',
      // headerStyle: () => {
      //   return { maxWidth: 100,minWidth:100 };
      // },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.position ? item?.position?.toFixed(1) : '-'}</>
        )
      },
    },
  ];

  const tableId = 'topcountry';
  const { pagination } = TablePagination(countryData, tableId, 10);
  return (
    <div className='section-block'>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={countryData || []}
          columns={columns}
          pagination={getPagination(countryData, pagination)}
          loading={loading}
        />
      </div>
    </div>
  )
}

export default TopCountryList
