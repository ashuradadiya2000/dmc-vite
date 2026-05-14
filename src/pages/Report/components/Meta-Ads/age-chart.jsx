import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../helper';
import { Spinner } from 'react-bootstrap';

const DemographicsData = ({ data, loading, currentItem }) => {
  const [chartData, setChartData] = useState({});
  const tabsList = currentItem?.tabs && currentItem?.tabs

  useEffect(() => {
    if (data) {
      setChartData(data)
    }
  }, [data]);

  const currentList = Object.entries(chartData)?.map(([name, values]) => {
    return {
      name,
      age_data: values
    };
  });

  const [selectAgeValue, setSelectAgeValue] = useState([]);
  const [selectValue, setSelectValue] = useState(null);

  useEffect(() => {
    if(tabsList){
      setSelectValue(tabsList)
    }
  }, [chartData])

  useEffect(() => {
    if (currentList) {
      const foundItem = currentList?.find(item => item?.name === selectValue?.value);
      
      if (foundItem) {
        const sortedData = isArrayValid(foundItem?.age_data)?.sort((a, b) => {
          const ageA = parseInt(a.age.split('-')[0]);
          const ageB = parseInt(b.age.split('-')[0]);
          return ageB - ageA;
        });

        const arrList = isArrayValid(sortedData)?.map(item => ({
          status_name: selectValue?.value ?? null,
          ...item
        }));

        setSelectAgeValue(arrList);
      }
    }
  }, [selectValue]);

  const chartDataList = {
    series: [
      {
        name: 'Female',
        data: selectAgeValue?.map((ele) => ele?.female?.toFixed(2) ?? 0),
      }
      , {
        name: 'Male',
        data: selectAgeValue?.map((ele) => ele?.male?.toFixed(2) ?? 0),
      },
      {
        name: 'Unknown',
        data: selectAgeValue?.map((ele) => ele?.unknown?.toFixed(2) ?? 0),
      }
    ],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 5,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
          horizontal: true,
          barHeight: '12px',
          dataLabels: {
            position: 'top',
          },
        }
      },
      stroke: {
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        tickPlacement: 'between',
        categories: selectAgeValue?.map((ele) => ele?.age),
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      legend: {
        show: true,
        horizontalAlign: 'right',
        position: 'top',
      },
      dataLabels: {
        enabled: false,
      },

      grid: {
        xaxis: {
          lines: {
            show: false
          }
        },
        padding: {
          top: -15,
          bottom: 0,
        }
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        shared: false,
        x: {
          formatter: function (val) {
            return val
          }
        },
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      colors: ['#FEC5BB', '#B5E2FA', '#4F0F61'],
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              height: 200,
            },
            xaxis: {
              labels: {
                formatter: function (value) {
                  return value;
                }
              },
              tickAmount: 2,
            },
            yaxis: {
              labels: {
                formatter: function (value) {
                  return formatCash(value);
                }
              },
            },
            plotOptions: {
              bar: {
                borderRadius: 5,
                borderRadiusApplication: "end",
                borderRadiusWhenStacked: "last",
                horizontal: false,
                columnWidth: '12px',
              }
            },
          }
        }
      ],
    },
  };

  return (
    <>
      {data?.length == 0 && loading ? <div className="page-loading"><Spinner animation="border" className='ms-2' variant="secondary" /></div> : <>
        {selectAgeValue?.length > 0 ?
          <>
            {/* <div className='row g-3 g-sm-5 mb-3'>
              <div className='col-sm-6'></div>
              <div className='col-sm-6'>
                <div className='select-age-dropdown text-capitalize'>
                  <SearchSelect
                    options={tabsList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue(val)
                    }}
                    formatOptionLabel={(options) => (
                      <div className="item-name">
                        {options?.label?.replaceAll('_', ' ')}
                      </div>
                    )}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
            </div> */}
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={350} />
          </>
          : <div className='page-loading'><h6>No Data Found</h6></div>}
      </>}
    </>
  )
}

export default DemographicsData
