import  { useEffect, useState } from 'react'
import Chart from 'react-google-charts';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import ReactCountryFlag from 'react-country-flag';
import { formatCash, getPagination, LoadingMessage } from '../../../../../../helper';

export const options = {
  colorAxis: { colors: ["#659DF0", '#659DF0', '#659DF0', '#659DF0', '#659DF0'] },
  // backgroundColor: "#81d4fa",
  datalessRegionColor: "#CFDFF7",
  defaultColor: "#f5f5f5",
  height: 250,
};

const CountryChart = ({ data, loading }) => {
  const [series, setSeries] = useState([["Country", "Clicks", "Impressions"]]);
  const [countryData, setCountryData] = useState([]);
  useEffect(() => {
    if (data?.length > 0) {
      const dataList = data?.sort((a, b) => b?.impressions - a?.impressions);
      setCountryData(dataList?.slice(0, 3))
      const formattedData = [
        ["Country", "Clicks", "Impressions"],
        ...dataList?.map((el) => [el.country, el.clicks, el.impressions]),
      ];
      setSeries(formattedData?.slice(0, 4));
    }
  }, [data]);

  const columns = [
    {
      dataField: 'country',
      text: 'country',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <span className='country'>{item?.country ? <>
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
      text: 'clicks',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.clicks ? formatCash(item?.clicks) : '-'}</>
        )
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? formatCash(item?.impressions) : '-'}</>
        )
      },
    },
  ];

  const tableId = 'country_performance_table';
  const { pagination } = TablePagination(countryData, tableId, 10);

  return (
    <div className='card title-card-body google-charts-card'>
      <div className='card-body-header'>
        <h5>Country Performance</h5>
      </div>
      <div className='card-body'>
        {loading ? <LoadingMessage className="page-loading"/> : data?.length > 0 ? <>
          <div className='chart-card-block'>
            <Chart
              chartType="GeoChart"
              width="100%"
              data={series}
              options={options}
            />
          </div>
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
        </> : <div className='center-loading'>No Data Found</div>}
      </div>
    </div>
  )
}

export default CountryChart
