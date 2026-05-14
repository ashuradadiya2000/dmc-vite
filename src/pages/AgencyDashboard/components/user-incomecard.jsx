import { useEffect, useState } from 'react'
import { IncomeIcons, UserIcons } from '../../../components/icons/icons-1'
import ReactApexChart from 'react-apexcharts';
import { calculateSum, errorToast, formatCash, formatMoney, isArrayValid, LoadingMessage } from '../../../helper';
import { GetIncomeCount, GetUsersCount } from '../../../services/agency-dashboard';
import moment from 'moment';
import { useSelector } from 'react-redux';
import DefultAvatar from '../../../assets/images/default-avatar.png';

const UserIncomeCard = ({ dateList, statusUpdate }) => {
  const [incomeList, setIncomeList] = useState("");
  const [incomeData, setIncomeData] = useState([]);
  const [userData, setUserData] = useState([]);
  const [userList, setUserList] = useState("");
  const [loading, setLoading] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [loadingIncome, setLoadingIncome] = useState(false);

  useEffect(() => {
    GetUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (dateList?.start && dateList?.end) {
      GetIncome();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, statusUpdate]);

  const GetIncome = async () => {
    try {
      const start_date = moment(dateList?.start).format('YYYY-MM-DD');
      const end_date = moment(dateList?.end).format('YYYY-MM-DD');
      if (start_date && end_date) {
        setLoadingIncome(true);
        const { data, status } = await GetIncomeCount(start_date, end_date);
        if (status === 200) {
          const totalIncome = data?.data?.gainIncome + data?.data?.lossIncome
          setIncomeList({
            ...data?.data,
            totalIncome
          });
          const currentList = data?.data && Object.entries(data?.data)?.map(([name, values]) => {
            return {
              name,
              values
            };
          });
          setIncomeData(currentList);
        }
        setLoadingIncome(false);
      }
    } catch (error) {
      setLoadingIncome(false);
       
      if (error?.response?.status !== 406) {
        errorToast(error);
      }
    }
  };


  const GetUsers = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetUsersCount();
      if (status === 200) {
        const currentList = data?.data && Object.entries(data?.data)?.map(([name, values]) => {
          return {
            name,
            values
          };
        });
        const totalUsers = calculateSum(currentList?.map(el => el?.values));
        const { client, ...rest } = data?.data;
        const agencyUsers = Object.values(rest).reduce((sum, value) => sum + value, 0);
        setUserList({
          ...data?.data,
          totalUsers,
          agencyUsers
        });
        const arrData = [
          {
            name: "Client",
            values: data?.data?.client ?? 0
          },
          {
            name: "Agency Users",
            values: (totalUsers ?? 0) - (data?.data?.client ?? 0)
          }
        ];
        setUserData(arrData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      if (error?.response?.status !== 406) {
        errorToast(error);
      }
    }
  };

  const incomeChartDataList = {
    series: isArrayValid(incomeData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(incomeData)?.map((ele) => ele?.name ?? ''),
      colors: ['#FF9900', '#EF2222'],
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
      labels: isArrayValid(userData)?.map((ele) => ele?.name?.replaceAll("_", " ") ?? ''),
      colors: ['#0088FF', '#C984EB', '#C984EB', '#C984EB', '#C984EB'],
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
      {/* <div className='col-xxl-12'>
        <div className='card card-body' style={{ '--bgcolor': '#FF8C3A' }}>
          {loadingIncome ? <LoadingMessage /> : incomeData?.length > 0 ? <>
            <div className='circle-chart-item'>
              <div className="chart-info">
                <div className='title-block'><div className='icons'><IncomeIcons /></div>Income</div>
                <h1>₹{formatCash(incomeList?.totalIncome ? incomeList?.totalIncome : 0)}</h1>
                <div className='chart-dec'>
                  <p>Total Income</p>
                  <div className='dec-item' style={{ '--color': '#FF8C3A', '--bgcolor': 'rgba(255 ,140, 58,0.1)' }}>
                    Gain: <strong>₹{incomeList?.gainIncome ? formatMoney(incomeList?.gainIncome) : 0}</strong><i className="ri-arrow-up-s-fill"></i>
                  </div>
                  <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
                    Loss: <strong>₹{incomeList?.lossIncome ? formatMoney(incomeList?.lossIncome) : 0}</strong><i className="ri-arrow-down-s-fill"></i>
                  </div>
                </div>
              </div>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={incomeChartDataList?.options} series={incomeChartDataList?.series} type='donut' height={139} width={139} />
              </div>
            </div>
          </> : <div className="google-loading">No Data Found</div>}
        </div>
      </div>
      <div className='col-xxl-12'>
        <div className='card card-body' style={{ '--bgcolor': '#C984EB' }}>
          {loading ? <LoadingMessage /> : userData?.length > 0 ? <>
            <div className='circle-chart-item'>
              <div className="chart-info">
                <div className='title-block'><div className='icons'><UserIcons /></div>Users</div>
                <h1>{userList?.totalUsers ? userList?.totalUsers : 0}</h1>
                <div className='chart-dec'>
                  <p>Total Users</p>
                  <div className='dec-item' style={{ '--color': '#0088FF', '--bgcolor': '#0088FF1a' }}>
                    Client: <strong>{userList?.client ? userList?.client : 0}</strong>
                  </div>
                  <div className='dec-item' style={{ '--color': '#C984EB', '--bgcolor': '#C984EB1a' }}>
                    Agency Users: <strong> {userList?.agencyUsers ? userList?.agencyUsers : 0} </strong>
                  </div>
                </div>
              </div>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={userChartDataList?.options} series={userChartDataList?.series} type='donut' height={139} width={139} />
              </div>
            </div>

          </> : <div className="google-loading">No Data Found</div>}
        </div>
      </div> */}
      <div className='col-xxl-4'>
        <div className='card card-body' style={{ '--bgcolor': '#FF8C3A' }}>
          <div className='title-block'><div className='icons'><IncomeIcons /></div>Income</div>
          {loadingIncome ? <LoadingMessage /> : incomeData?.length > 0 ? <>
            <div className='circle-chart-item'>
              <div className="chart-info">
                <h1>₹{incomeList?.totalIncome ? formatMoney(incomeList?.totalIncome) : 0}</h1>
                <p>Total Income</p>
              </div>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={incomeChartDataList?.options} series={incomeChartDataList?.series} type='donut' height={100} width={100} />
              </div>
            </div>
            <div className='chart-dec'>
              <div className='dec-item' style={{ '--color': '#FF8C3A', '--bgcolor': 'rgba(255 ,140, 58,0.1)' }}>
                Gain: <strong>₹{incomeList?.gainIncome ? formatMoney(incomeList?.gainIncome) : 0}</strong><i className="ri-arrow-up-s-fill"></i>
              </div>
              <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
                Loss: <strong>₹{incomeList?.lossIncome ? formatMoney(incomeList?.lossIncome) : 0}</strong><i className="ri-arrow-down-s-fill"></i>
              </div>
            </div>
          </> : <div className="google-loading">No Data Found</div>}
        </div>
      </div>
      <div className='col-xxl-4'>
        <div className='card card-body' style={{ '--bgcolor': '#C984EB' }}>
          <div className='title-block'><div className='icons'><UserIcons /></div>Users</div>
          {loading ? <LoadingMessage /> : userData?.length > 0 ? <>
            <div className='circle-chart-item'>
              <div className="chart-info">
                <h1>{userList?.totalUsers ? userList?.totalUsers : 0}</h1>
                <p>Total Users</p>
              </div>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={userChartDataList?.options} series={userChartDataList?.series} type='donut' height={100} width={100} />
              </div>
            </div>

            <div className='chart-dec'>
              <div className='dec-item' style={{ '--color': '#0088FF', '--bgcolor': '#0088FF1a' }}>
                Client: <strong>{userList?.client ? userList?.client : 0}</strong>
              </div>
              <div className='dec-item' style={{ '--color': '#C984EB', '--bgcolor': '#C984EB1a' }}>
                Agency Users: <strong> {userList?.agencyUsers ? userList?.agencyUsers : 0} </strong>
              </div>
            </div>
          </> : <div className="google-loading">No Data Found</div>}
        </div>
      </div>
      <div className='col-lg-4 d-none d-xxl-block'>
        <div className='card card-body project-logo-dropdown'>
          <div className="url-logo">
            <img src={userInfo?.profile_url ? userInfo?.profile_url : DefultAvatar} alt="" />
          </div>
          <h5 className='logo-name text-capitalize'>{userInfo?.company_name ? userInfo?.company_name : ''}</h5>
        </div>
      </div>
    </>
  )
}

export default UserIncomeCard
