import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../../helper';
import SearchSelect from '../../../../../../components/select';
import { Spinner } from 'react-bootstrap';

// Static data for the chart
const staticChartData = {
  ag: {
    Clicks: [
      { age: '18-24', female: 123, male: 150, unknown: 10 },
      { age: '25-34', female: 234, male: 220, unknown: 20 },
      { age: '35-44', female: 345, male: 310, unknown: 30 }
    ],
    'Cost per link click': [
      { age: '18-24', female: 22, male: 18, unknown: 5 },
      { age: '25-34', female: 35, male: 30, unknown: 8 },
      { age: '35-44', female: 40, male: 35, unknown: 12 }
    ],
    CPC: [
      { age: '18-24', female: 1.5, male: 1.8, unknown: 0.2 },
      { age: '25-34', female: 2.0, male: 2.2, unknown: 0.3 },
      { age: '35-44', female: 2.3, male: 2.5, unknown: 0.5 }
    ],
    CTR: [
      { age: '18-24', female: 3.4, male: 3.6, unknown: 0.6 },
      { age: '25-34', female: 4.5, male: 4.2, unknown: 0.9 },
      { age: '35-44', female: 5.1, male: 5.0, unknown: 1.0 }
    ],
    Impressions: [
      { age: '18-24', female: 1500, male: 1600, unknown: 300 },
      { age: '25-34', female: 2300, male: 2200, unknown: 400 },
      { age: '35-44', female: 3450, male: 3100, unknown: 500 }
    ],
    'Link click ctr': [
      { age: '18-24', female: 0.8, male: 0.9, unknown: 0.1 },
      { age: '25-34', female: 1.0, male: 1.1, unknown: 0.2 },
      { age: '35-44', female: 1.3, male: 1.2, unknown: 0.3 }
    ],
    'Link Click': [
      { age: '18-24', female: 800, male: 900, unknown: 100 },
      { age: '25-34', female: 1000, male: 1100, unknown: 200 },
      { age: '35-44', female: 1300, male: 1200, unknown: 300 }
    ],
    Reach: [
      { age: '18-24', female: 1200, male: 1300, unknown: 200 },
      { age: '25-34', female: 2000, male: 1800, unknown: 300 },
      { age: '35-44', female: 3000, male: 2800, unknown: 400 }
    ],
    Spend: [
      { age: '18-24', female: 150, male: 180, unknown: 20 },
      { age: '25-34', female: 230, male: 220, unknown: 30 },
      { age: '35-44', female: 345, male: 310, unknown: 50 }
    ]
  }
};

const AgeChart = ({ loadingData }) => {
  const [chartData, setChartData] = useState(staticChartData.ag); 

  const currentList = Object.entries(chartData)?.map(([name, values]) => {
    return {
      name,
      age_data: values
    };
  });

  const statusList = Object.entries(chartData)?.map(([name]) => {
    return {
      value: name,
      label: name
    };
  });

  const [selectValue, setSelectValue] = useState({
    label: '',
    value: ''
  });

  const [selectAgeValue, setSelectAgeValue] = useState([]);

  useEffect(() => {
    setSelectValue({
      label: currentList[0]?.name,
      value: currentList[0]?.name
    });
  }, [chartData]);

  useEffect(() => {
    if (currentList) {
      for (const item of currentList) {
        if (item?.name === selectValue?.value) {
          const sortedData = isArrayValid(item?.age_data)?.sort((a, b) => {
            const ageA = parseInt(a.age.split('-')[0]);
            const ageB = parseInt(b.age.split('-')[0]);
            return ageB - ageA;
          });
          const arrList = isArrayValid(sortedData)?.map(item => ({
            status_name: selectValue?.value ? selectValue?.value : null,
            ...item
          }));
          setSelectAgeValue(arrList);
        }
      }
    }
  }, [selectValue]);

  const chartDataList = {
    series: [
      {
        name: 'Female',
        data: selectAgeValue?.map((ele) => ele?.female?.toFixed(2) ?? 0)
      },
      {
        name: 'Male',
        data: selectAgeValue?.map((ele) => ele?.male?.toFixed(2) ?? 0)
      },
      {
        name: 'Unknown',
        data: selectAgeValue?.map((ele) => ele?.unknown?.toFixed(2) ?? 0)
      }
    ],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        }
      },
      plotOptions: {
        bar: {
          borderRadius: 5,
          horizontal: true,
          barHeight: '12px'
        }
      },
      xaxis: {
        categories: selectAgeValue?.map((ele) => ele?.age),
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top'
      },
      dataLabels: {
        enabled: false
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#FEC5BB', '#B5E2FA', '#4F0F61']
    }
  };

  return (
    <>
      {loadingData ? (
        <div className="page-loading">
          <Spinner animation="border" className="ms-2" variant="secondary" />
        </div>
      ) : (
        <>
          {selectAgeValue?.length > 0 ? (
            <>
              <div className="row g-3 g-sm-5 mb-3">
                <div className="col-sm-6"></div>
                <div className="col-sm-6">
                  <div className="select-age-dropdown text-capitalize">
                    <SearchSelect
                      options={statusList || []}
                      getOptionLabel={(opt) => opt.label}
                      getOptionValue={(opt) => opt.value}
                      value={selectValue}
                      placeholder="Select Status"
                      onChange={(val) => setSelectValue(val)}
                      formatOptionLabel={(statusList) => (
                        <div className="item-name">
                          {statusList?.label?.replaceAll('_', ' ')}
                        </div>
                      )}
                      maxMenuHeight={185}
                    />
                  </div>
                </div>
              </div>
              <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type="bar" height={350} />
            </>
          ) : (
            <div className="page-loading">
              <h6>No results found</h6>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AgeChart;
