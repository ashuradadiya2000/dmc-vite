import { useEffect, useState } from 'react'
import CustomTable from '../../../components/table';
import Chart from 'react-google-charts';
import ReactCountryFlag from 'react-country-flag';
import { color } from 'highcharts';

const SaleRevenue = () => {
  const [chartsData, setChartsData] = useState([]);

  const chartList = [
    {
      "dimensionType": "2025-05-01",
      "income": 2144,
      "expense": 3346,
    },
    {
      "dimensionType": "2025-05-02",
      "income": 2527,
      "expense": 2569,
    },
    {
      "dimensionType": "2025-05-03",
      "income": 1758,
      "expense": 2641,
    },
    {
      "dimensionType": "2025-05-04",
      "income": 2246,
      "expense": 3245,
    },
    {
      "dimensionType": "2025-05-05",
      "income": 2745,
      "expense": 4928,
    },
    {
      "dimensionType": "2025-05-06",
      "income": 3645,
      "expense": 3204,
    },
    {
      "dimensionType": "2025-05-07",
      "income": 4558,
      "expense": 3624,
    }
  ]

  useEffect(() => {
    if (chartList) {
      setChartsData(chartList);
    } else {
      setChartsData(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, []);

  const countryList = [
    {
      "id": 2124,
      "name": "Canada",
      "country_code": "CA",
      "income": 26524,
      "expense": 254,
      color: "#3BC9DB"
    },
    {
      "id": 2276,
      "name": "Germany",
      "country_code": "DE",
      "income": 26524,
      "expense": 254,
      color: "#8098F9"
    },
    {
      "id": 2356,
      "name": "India",
      "country_code": "IN",
      "income": 26524,
      "expense": 254,
      color: "#DA77F2"

    },
    {
      "id": 2036,
      "name": "Australia",
      "country_code": "AU",
      "income": 26524,
      "expense": 254,
      color: "#FCE643"
    },
    {
      "id": 2076,
      "name": "Brazil",
      "country_code": "BR",
      "income": 26524,
      "expense": 254,
      color: "#32D583"
    }
  ]

  const countryDataList = [
    ["Country", "Value"],
    ["Canada", 700],
    ["Brazil", 500],
    ["Germany", 440],
    ["India", 756],
    ["Australia", 458],
  ];

  const options = {
    colorAxis: {
      colors: ["#3BC9DB", "#32D583", "#8098F9", "#DA77F2", "#FCE643"],
    },
    datalessRegionColor: "#f5f5f5",
    defaultColor: "#8098F9",
    displayMode: "regions",
    enableRegionInteractivity: true,
    resolution: "countries",
    legend: "none",
  };

  const columns = [
    {
      dataField: 'name',
      text: 'Sale Revenue',
      formatter: (_, item) => {
        return (
          <div className='country-name' style={{ "--bg-color": item?.color }}> <span><ReactCountryFlag countryCode={item?.country_code} svg title={item?.country_code} style={{ width: "20px", height: "16px", }} /></span> {item?.name} </div>
        );
      },
    },
    {
      dataField: 'income',
      text: 'Income',
      formatter: (_, item) => {
        return (
          <span className='text-success'> ${item?.income} </span>
        );
      },
    },
    {
      dataField: 'expense',
      text: 'Expense',
      formatter: (_, item) => {
        return (
          <> ${item?.expense} </>
        );
      },
    }
  ];

  return (
    <>
      <div className='card sale-revenue shadow-none'>
        <div className="card-body">
          <div className="card-title-block">
            <div className="title-block">
              <h4 className='mb-0'>Sale Revenue</h4>
            </div>
          </div>
          <div className='row align-items-center'>
            <div className='col-md-6'>
              <Chart
                chartType="GeoChart"
                width="100%"
                height="350px"
                data={countryDataList}
                options={options}
              />
            </div>
            <div className='col-md-6'>
              <div className='sale-revenue-table'>
                <CustomTable
                  bootstrap4
                  keyField="id"
                  data={countryList || []}
                  columns={columns}
                  // loading={loading}
                  className='salerevenue-table'
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SaleRevenue
