import { useEffect, useState } from 'react'
import { ProjectOverviewIcons } from '../../../components/icons'
import ReactApexChart from 'react-apexcharts';
import { errorToast, formatCash, formatMoney, isArrayValid, LoadingMessage } from '../../../helper';
import { ProjectCountOverview } from '../../../services/agency-dashboard';
import moment from 'moment';
import { useSelector } from 'react-redux';

const ProjectOverview = ({ dateList, dateRange, statusUpdate }) => {
  const [chartData, setChartData] = useState([]);
  const [planData, setPlanData] = useState("");
  const [projectPlanData, setProjectPlanData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { role } = useSelector((state) => state?.user);
  const { userTypeInfo } = useSelector((state) => state?.userTypeInfo);

  useEffect(() => {
    if (dateList?.start && dateList?.end) {
      setTimeout(() => {
        GetProjectCountOverview();
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList]);

  useEffect(() => {
    if (statusUpdate) {
      GetProjectCountOverview(); // instantly for status change
    }
  }, [statusUpdate]);

  const GetProjectCountOverview = async () => {
    try {
      const start_date = moment(dateList?.start).format('YYYY-MM-DD');
      const end_date = moment(dateList?.end).format('YYYY-MM-DD');
      if (start_date && end_date) {
        setLoading(true);
        const { data, status } = await ProjectCountOverview(start_date, end_date);
        if (status === 200) {
          setPlanData(data?.data);
          if (data?.data?.services?.length > 0) {
            setProjectPlanData(data?.data?.services);
          }
          setChartData([
            { name: 'Project Loss', values: data?.data?.projectLoss },
            { name: 'Project Gain', values: data?.data?.projectGain }
          ]);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.values ?? 0),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.name ?? 0),
      colors: ['#EF2222', '#5A63F9'],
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
          breakpoint: 575,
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
    <div className='card card-body' style={{ '--bgcolor': '#5a63f9' }}>
      {loading ? <LoadingMessage className="page-loading" /> : planData ? <>
        {/* <div className='circle-chart-item'>
          <div className="chart-info">
            <div className='title-block mb-4'><div className='icons'><ProjectOverviewIcons /></div>Project Overview</div>
            <h1>{planData?.totalProject ? planData?.totalProject : 0}</h1>
            <p>Total Projects</p>
            <div className='chart-dec mt-3'>
              <div className='dec-item' style={{ '--color': '#5a63f9', '--bgcolor': 'rgba(90 ,99, 249,0.1)' }}>
                Project Gain: <strong>{planData?.projectGain ? planData?.projectGain : 0}</strong><i className="ri-arrow-up-s-fill"></i>
              </div>
              <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
                Project Loss: <strong>{planData?.projectLoss ? planData?.projectLoss : 0}</strong><i className="ri-arrow-down-s-fill"></i>
              </div>
            </div>
          </div>
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={170} width={170} />
          </div>
        </div> */}
        <div className='title-block'><div className='icons'><ProjectOverviewIcons /></div>Project Overview</div>
        <div className='circle-chart-item'>
          <div className="chart-info">
            <h1>{planData?.totalProject ? planData?.totalProject : 0}</h1>
            <p>Total Projects</p>
          </div>
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={130} width={130} />
          </div>
        </div>
        <div className='chart-dec mt-3'>
          <div className='dec-item' style={{ '--color': '#5a63f9', '--bgcolor': 'rgba(90 ,99, 249,0.1)' }}>
            Project Gain: <strong>{planData?.projectGain ? planData?.projectGain : 0}</strong><i className="ri-arrow-up-s-fill"></i>
          </div>
          <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
            Project Loss: <strong>{planData?.projectLoss ? planData?.projectLoss : 0}</strong><i className="ri-arrow-down-s-fill"></i>
          </div>
        </div>
        {role == 'other' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency' ? <>
          {/* <div className='project-plan-items mt-3'>
            {isArrayValid(projectPlanData)?.map((item, i) => {
              const colors = ['#FFFFEB', '#E4F8FF', '#DBE5FC']
              const color = colors[i % colors?.length];
              const icons = [<SeoCardIcon />, <PaidMediaCardIcon />, <SocialMediaCardIcon />]
              const [countKey, incomeKey] = Object.keys(item);
              const countLabel = countKey?.replace("_pc", "")?.replace(/_/g, " ");
              const count = item[countKey];
              const income = item[incomeKey];
              return (
                <div key={i} className='plan-items' style={{ "--color": color, "--shadow": color + '40' }}>
                  <div className='item-content'>
                    <div className='item-icons'>{icons[i]}</div>
                    <h6 className='text-uppercase'>{countLabel}</h6>
                    <h4>{count ? count : 0}</h4>
                  </div>
                </div>
              )
            })}
          </div> */}
          <hr style={{ color: '#e6e6e6', opacity: 1 }} className='my-3 my-xl-4' />
          <div className='project-plan-items'>
            {isArrayValid(projectPlanData)?.map((item, i) => {
              const colors = ['#2D023D', '#3F72D6', '#AC74C0']
              const color = colors[i % colors?.length];
              const [countKey, incomeKey] = Object.keys(item);
              const countLabel = countKey?.replace("_pc", "")?.replace(/_/g, " ");
              const count = item[countKey];
              const income = item[incomeKey];
              return (
                <div key={i} className='plan-items' style={{ "--color": color, "--shadow": color + '40' }}>
                  <div className='item-content'>
                    <h6 className='text-uppercase'>{countLabel}</h6>
                    <div className='project-count'><span>{count ? count : 0} New Projects</span> <small>In {dateRange && dateRange?.label}</small></div>
                  </div>
                  <div className='total-income'>
                    <span>Total Income:</span>
                    <div className='total-count'>₹{income ? formatMoney(income) : 0}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </> : ''}
      </> : <div className="page-loading">No Data Found</div>}
    </div>
  )
}

export default ProjectOverview
