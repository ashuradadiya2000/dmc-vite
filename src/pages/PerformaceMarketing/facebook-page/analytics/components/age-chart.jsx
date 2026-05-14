import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../../helper';
import SearchSelect from '../../../../../components/select';
import { Spinner } from 'react-bootstrap';

const AgeChart = ({ campaignsGraph, loadingData }) => {
  const [chartData, setChartData] = useState({});
  useEffect(() => {
    if (campaignsGraph && campaignsGraph?.ag) {
      setChartData(campaignsGraph?.ag)
    }
  }, [campaignsGraph?.ag]);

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
    })

  }, [chartData])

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
      {campaignsGraph?.length == 0 && loadingData ? <div className="page-loading"><Spinner animation="border" className='ms-2' variant="secondary" /></div> : <>
        {selectAgeValue?.length > 0 ?
          <>
            <div className='row g-3 mb-3'>
              <div className='col-sm-6'></div>
              <div className='col-sm-6'>
                <div className='select-age-dropdown text-capitalize'>
                  <SearchSelect
                    options={statusList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue(val)
                    }}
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
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={350} />
          </>
          : <div className='page-loading'><h6>No Data Found</h6></div>}
      </>}
    </>
  )
}

export default AgeChart
