import { useEffect, useState } from 'react'
import SearchSelect from '../../../../components/select';
import { formatCash, isArrayValid } from '../../../../helper';
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';

const PlatFormChartData = ({ data, loading, currentItem }) => {
  const [chartData, setChartData] = useState({});
  const [selectPlatformList, setSelectPlatformList] = useState(null);
  const [selectDevices, setSelectDevices] = useState({});
  const tabsList = currentItem?.tabs?.length > 0 ? currentItem?.tabs : [];

  useEffect(() => {
    if (data) {
      setChartData(data)
    }
  }, [data]);

  const currentList = chartData && Object.entries(chartData)?.map(([name, values]) => {
    return {
      name,
      items: values
    };
  });

  const platformDataList = isArrayValid(currentList)?.map(obj => ({
    ...obj,
    items: obj && obj?.items && Object.entries(obj?.items)?.map(([name, values]) => ({
      name,
      ...values
    }))
  }));

  const devicesList = Object.entries(chartData)?.map(([name, values]) => {
    return {
      value: name,
      label: name?.replaceAll('_', ' ')
    };
  });

  useEffect(() => {
    if (devicesList && devicesList?.length > 0) {
      setSelectDevices(devicesList[0]);
    }
  }, [chartData]);

  useEffect(() => {
    const selectedPlatform = platformDataList?.find(item => item?.name === selectDevices?.value);
    if (selectedPlatform) {
      setSelectPlatformList(selectedPlatform);
    }
  }, [selectDevices]);

  const colors = ['#5bd982', '#1cb7b4', '#f9ab00', '#1e8e3e'];

  const chartDataList = {
    series: tabsList?.map(({ label, value }) => ({
      name: label,
      data: isArrayValid(selectPlatformList?.items)?.map((ele) => ele?.[value]),
    })),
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
          columnWidth: '18px',
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last"
        }
      },
      stroke: {
        width: 4,
        colors: ["transparent"],
      },

      xaxis: {
        tickPlacement: 'between',
        categories: isArrayValid(selectPlatformList?.items)?.map(ele => ele?.name?.replaceAll('_', ' ')),
        labels: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
      },
      yaxis: isArrayValid(tabsList)?.map((el, index) => ({
        seriesName: el.label,
        opposite: index === 1,
        axisBorder: {
          show: true,
          color: colors[index] || '#000'
        },
        min: 0,
        labels: {
          style: {
            colors: colors[index] || '#000'
          },
          formatter: function (value) {
            return formatCash(Number(value ?? 0).toFixed(2));
          }
        }
      })),
      dataLabels: {
        enabled: false,
      },
      grid: {
        yaxis: {
          lines: {
            show: false
          }
        },
      },
      legend: {
        show: false,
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
      colors: ['#5bd982', '#1cb7b4'],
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

  const renderDevicesImage = (value) => {
    if (value === 'desktop') {
      return <img src={require(`../../../../assets/images/desktop-device.png`)} alt="" />;
    } else if (value === 'mobile_app') {
      return <img src={require(`../../../../assets/images/mobile-device.png`)} alt="" />;
    }
    return null;
  };
  return (
    <>
      {data?.length == 0 && loading ? <div className="page-loading"><Spinner animation="border" className='ms-2' variant="secondary" /></div> : <>
        {selectPlatformList?.items?.length > 0 ?
          <div className='meta-progressbar-block'>
            {/* <div className='row g-3'>
              <div className='col-sm-4'>
                <div className='select-network-dropdown text-capitalize'>
                  <SearchSelect
                    options={tabsList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue1 ?? ''}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue1(val)
                    }}
                    formatOptionLabel={options => (
                      <div className="item-name">
                        {options?.label && <span className='status-box' style={{ '--bg-color': '#5bd982' }}></span>}
                        <span className='title-name'>{options?.label}</span>
                      </div>
                    )}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
              <div className='col-sm-4'>
                <div className='select-network-dropdown text-capitalize'>
                  <SearchSelect
                    options={tabsList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue2 ?? ''}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue2(val)
                    }}
                    formatOptionLabel={options => (
                      <div className="item-name">
                        {options?.label && <span className='status-box' style={{ '--bg-color': '#1cb7b4' }}></span>}
                        <span className='title-name'>{options?.label}</span>
                      </div>
                    )}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
              <div className='col-sm-4'>
                <div className='select-network-dropdown device-dropdown text-capitalize'>
                  <SearchSelect
                    options={devicesList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectDevices}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectDevices(val)
                    }}
                    formatOptionLabel={devicesList => (
                      <div className={`item-name ${devicesList?.value === selectDevices?.value ? 'active' : ''}`}>
                        <span>{devicesList?.label}</span>
                        {renderDevicesImage(devicesList?.value)}
                      </div>
                    )}
                    isSearchable={false}
                    maxMenuHeight={185}
                  />
                </div>
              </div>
            </div> */}
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={330} />
          </div>
          : <div className='page-loading'><h6>No Data Found</h6></div>}
      </>}
    </>
  )
}

export default PlatFormChartData