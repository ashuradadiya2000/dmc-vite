import { useEffect, useState } from 'react'
import { ProjectOverviewIcons, } from '../../../components/icons/icons'
import ReactApexChart from 'react-apexcharts';
import { formatCash, handleScrollSection, isArrayValid, LoadingMessage, textCapitalize } from '../../../helper';
import ToolTipCustom from '../../../components/tooltip';
import RecurringProjectsModal from '../../AgencyDashboard/components/recurring-projects-modal';
import { Modal } from 'react-bootstrap';
import AgencyNewDateRangePicker from '../../AgencyDashboard/datepicker/agency-datepicker';

const ProjectOverviewCard = ({ data, handleOnClick, loading, dateList, dateRange, customDate, setSelectedDate, handleModalShow }) => {
  const [chartData, setChartData] = useState([]);
  const [projectModal, setProjectModal] = useState(false);

  useEffect(() => {
    if (data) {
      const order = ["recurring", "onboard", "paused"];
      const currentList = data && Object.entries(data)?.map(([label, value]) => {
        return {
          label,
          value,
        };
      });

      const sortedData = order?.map((label) =>
        currentList?.find((item) => item?.label === label)
      );
      setChartData(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);


  const handleProjectModalClose = () => {
    setProjectModal(false);
  }

  const chartColor = ["#33CB2B", "#8F25EB", "#E51818"]

  const projectChartData = {
    series: [
      {
        name: "Projects",
        data: isArrayValid(chartData)?.map((ele) => ele?.value ?? 0),
      },
    ],
    options: {
      chart: {
        stacked: false,
        toolbar: { show: false },
        zoom: { enabled: false },
        events: {
          dataPointSelection: (event, chartContext, config) => {
            const category = config.w.config.xaxis.categories[config.dataPointIndex];
            const value = config.w.config.series[config.seriesIndex].data[config.dataPointIndex];
            handleModalShow('project_overview', category?.toLowerCase())
          },
        },
      },
      plotOptions: {
        bar: {
          dataLabels: {
            position: 'top',
          },
          distributed: true,
          columnWidth: "60px",
          borderRadius: 4,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
        },
      },
      stroke: {
        width: 0,
        colors: ["transparent"],
      },
      xaxis: {
        categories: isArrayValid(chartData)?.map((ele) => textCapitalize(ele?.label ?? '')),
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        forceNiceScale: true,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          formatter: (value) => formatCash(value),
        },
      },
      legend: { show: false },
      dataLabels: {
        enabled: true,
        offsetY: -25,
        style: {
          fontWeight: '500',
          colors: chartColor,
        },
        formatter: function (val) {
          return val > 0 ? val : '';
        }
      },
      grid: {
        borderColor: '#D2D5DA',
        strokeDashArray: 5,
        yaxis: { lines: { show: true } },
        xaxis: { lines: { show: false } },
        padding: { top: 0, bottom: 0, left: 10, right: -15 },
      },
      fill: {
        opacity: 1,
        type: "gradient",
        gradient: {
          shade: "light",
          type: "vertical",
          shadeIntensity: 0,
          inverseColors: true,
          opacityFrom: 1,
          opacityTo: 0.6,
          stops: [0, 100],
        },
      },
      tooltip: {
        x: { formatter: (val) => val },
        y: { formatter: (value) => formatCash(value) },
      },
      colors: chartColor,
      responsive: [
        {
          breakpoint: 1499,
          options: {
            chart: { height: "307px" }
          }
        },
        {
          breakpoint: 1200,
          options: {
            chart: { height: "215px" }
          }
        },
        {
          breakpoint: 768,
          options: {
            plotOptions: {
              bar: {
                columnWidth: "20px",
              },
            },
          }
        }
      ],
    },
  };

  return (
    <>
      <div className='card card-body projectover-chart-block pb-0' style={{ '--bgcolor': '#5a63f9' }}>
        <div className='title-block'>
          <div className='icons'><ProjectOverviewIcons /></div><span className='icons-title'>Project Overview</span>
          <AgencyNewDateRangePicker
            className="ms-auto"
            value={dateList}
            dateRange={dateRange}
            customSelectDate={customDate}
            callback={(start, end) => {
              setSelectedDate(prev => ({
                ...prev,
                project_overview: { start, end }
              }));
              handleOnClick({ start, end }, 'project_overview')
            }}
          />
        </div>
        {loading ? <LoadingMessage /> : <>
          <div className='project-total-count'>
            <div className="total-project-info">
              <h1 onClick={() => handleScrollSection('project_insight')}>{data?.totalProjects ? data?.totalProjects : 0}</h1>
              <p onClick={() => handleScrollSection('project_insight')}>Total Projects</p>
            </div>
            <div className="total-project-info">
              <h1 onClick={() => handleScrollSection('project_insight')}>{data?.activeProjects ? data?.activeProjects : 0}</h1>
              <p onClick={() => handleScrollSection('project_insight')}>Active Projects<ToolTipCustom values={<div className='p-2'><h6 className='mb-1'>Total Active Projects</h6> <p className='mb-0'>Sum of all projects excluding unassigned.</p></div>} icons={<i className="ri-information-line"></i>} /></p>
            </div>
          </div>
          <ReactApexChart options={projectChartData?.options} series={projectChartData?.series} type='bar' height={307} />
        </>}
      </div>
      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={projectModal} onHide={handleProjectModalClose} centered>
        <>
          <RecurringProjectsModal handleClose={handleProjectModalClose} />
        </>
      </Modal>
    </>
  )
}

export default ProjectOverviewCard
