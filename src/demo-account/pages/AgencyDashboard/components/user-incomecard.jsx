import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../helper';
import { IncomeIcons, UserIcons } from '../../../../components/icons/icons-1';

const UserIncomeCard = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [userData, setUserData] = useState([]);

  const incomeDataList = [{
    name: 'Loss',
    values: 45876
  }, {
    name: 'Gain',
    values: 6783
  }]

  const userdata = [{
    name: 'Client',
    values: 110
  }, {
    name: 'Agency Users',
    values: 110
  }]

  useEffect(() => {
    setIncomeData(incomeDataList);
    setUserData(userdata);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const incomeChartDataList = {
    series: isArrayValid(incomeData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(incomeData)?.map((ele) => ele?.name ?? ''),
      colors: ['#EF2222', '#FF9900'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'left',
        show: false,
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        show: true,
        padding: { top: 0, bottom: -10, left: -5, right: -5 },
      },

      plotOptions: {
        pie: {
          donut: {
            size: "55%",
            labels: {
              show: false,
              name: {
                show: false,
              },
              value: {
                show: false,
              },
              total: {
                show: false,
                label: "Total",
                formatter: function (w) {
                  return w.globals.seriesTotals.reduce((a, b) => {
                    return formatCash(a + b);
                  }, 0);
                },
              },
            },
          },
        },
      },

      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      responsive: [
        {
          breakpoint: 1499,
          options: {
            chart: {
              height: '100px',
              width: '100px'
            },
          },
        },
        {
          breakpoint: 1230,
          options: {
            chart: {
              height: '100px',
              width: '100px'
            },
          },
        }
      ]
    },
  };

  const userChartDataList = {
    series: isArrayValid(userData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(userData)?.map((ele) => ele?.name ?? ''),
      colors: ['#0088FF', '#C984EB'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'left',
        show: false,
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        show: true,
        padding: { top: 0, bottom: -10, left: -5, right: -5 },
      },

      plotOptions: {
        pie: {
          donut: {
            size: "55%",
            labels: {
              show: false,
              name: {
                show: false,
              },
              value: {
                show: false,
              },
              total: {
                show: false,
                label: "Total",
                formatter: function (w) {
                  return w.globals.seriesTotals.reduce((a, b) => {
                    return formatCash(a + b);
                  }, 0);
                },
              },
            },
          },
        },
      },

      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      responsive: [
        {
          breakpoint: 1499,
          options: {
            chart: {
              height: '100px',
              width: '100px'
            },
          },
        },
        {
          breakpoint: 1230,
          options: {
            chart: {
              height: '100px',
              width: '100px'
            },
          },
        }
      ]
    },
  };
  return (
    <>
      <div className='col-lg-4'>
        <div className='card card-body' style={{ '--bgcolor': '#FF8C3A' }}>
          <div className='title-block'><div className='icons'><IncomeIcons /></div>Income</div>
          <div className='circle-chart-item'>
            <div className="chart-info">
              <h1>₹{formatCash(45000)}</h1>
              <p>Total Income</p>
            </div>
            <div id="chart" className='chart-list-wrapper'>
              <ReactApexChart options={incomeChartDataList?.options} series={incomeChartDataList?.series} type='donut' height={100} width={100} />
            </div>
          </div>
          <div className='chart-dec'>
            <div className='dec-item' style={{ '--color': '#FF8C3A', '--bgcolor': 'rgba(255 ,140, 58,0.1)' }}>
              Gain: <strong>₹45,876</strong><i className="ri-arrow-up-s-fill"></i>
            </div>
            <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
              Loss: <strong>₹6,783</strong><i className="ri-arrow-down-s-fill"></i>
            </div>
          </div>
        </div>
      </div>
      <div className='col-lg-4'>
        <div className='card card-body' style={{ '--bgcolor': '#C984EB' }}>
          <div className='title-block'><div className='icons'><UserIcons /></div>Users</div>
          <div className='circle-chart-item'>
            <div className="chart-info">
              <h1>120</h1>
              <p>Total Users</p>
            </div>
            <div id="chart" className='chart-list-wrapper'>
              <ReactApexChart options={userChartDataList?.options} series={userChartDataList?.series} type='donut' height={100} width={100} />
            </div>
          </div>
          <div className='chart-dec'>
            <div className='dec-item' style={{ '--color': '#C984EB', '--bgcolor': 'rgba(201 ,132, 135,0.1)' }}>
              Agency Users: <strong>110</strong>
            </div>
            <div className='dec-item' style={{ '--color': '#0088FF', '--bgcolor': 'rgba(0 ,136, 255,0.1)' }}>
              Client: <strong>10</strong>
            </div>
          </div>
        </div>
      </div>
      <div className='col-lg-4'>
        <div className='card card-body'>
          <div className="url-logo">
            <img src="https://dev.dmcockpit.com/backend/uploads/user/20241014041015.jpg" alt="" />
          </div>
          <h5 className='logo-name'>Demo</h5>
        </div>
      </div>
    </>
  )
}

export default UserIncomeCard
