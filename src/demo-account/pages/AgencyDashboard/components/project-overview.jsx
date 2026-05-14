import React, { useEffect, useState } from 'react'
import { ProjectOverviewIcons } from '../../../../components/icons/icons'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid } from '../../../../helper';

const ProjectOverview = () => {
  const [chartData, setChartData] = useState([]);
  const [planData, setPlanData] = useState([]);

  const data = [{
    name: 'Project Loss',
    values: 30
  }, {
    name: 'Project Gain',
    values: 70
  }]

  const planDataList = [{
    name: 'SEO',
    value: 12000,
    projectCount: 10
  }, {
    name: 'Paid Media',
    value: 14000,
    projectCount: 16
  },
  {
    name: 'Social Media',
    value: 18000,
    projectCount: 15
  }]

  useEffect(() => {
    setChartData(data);
    setPlanData(planDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.name ?? ''),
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
              height: '130px',
              width: '130px'
            },
          },
        },
        {
          breakpoint: 1230,
          options: {
            chart: {
              height: '130px',
              width: '130px'
            },
          },
        }
      ]
    },
  };
  return (
    <div className='card card-body' style={{ '--bgcolor': '#5a63f9' }}>
      <div className='title-block'><div className='icons'><ProjectOverviewIcons /></div>Project Overview</div>
      <div className='circle-chart-item'>
        <div className="chart-info">
          <h1>150</h1>
          <p>Total Projects</p>
        </div>
        <div id="chart" className='chart-list-wrapper'>
          <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={130} width={130} />
        </div>
      </div>
      <div className='chart-dec'>
        <div className='dec-item' style={{ '--color': '#5a63f9', '--bgcolor': 'rgba(90 ,99, 249,0.1)' }}>
          Project Gain: <strong>70</strong><i className="ri-arrow-up-s-fill"></i>
        </div>
        <div className='dec-item' style={{ '--color': '#EF2222', '--bgcolor': 'rgba(236 ,34, 34,0.1)' }}>
          Project Loss: <strong>30</strong><i className="ri-arrow-down-s-fill"></i>
        </div>
      </div>
      <hr style={{ color: '#e6e6e6', opacity: 1 }} className='my-4' />
      <div className='text-end days-name'>Last 30 Days</div>
      <div className='project-plan-items'>
        {isArrayValid(planData)?.map((item, i) => {
          const color = ['#2D023D', '#3F72D6', '#AC74C0']
          return (
            <div key={i} className='plan-items' style={{"--color" : color[i],"--shadow" : color[i]+'40'}}>
              <div className='item-content'>
                <h6>{item?.name}</h6>
                <div className='project-count'><span>{item?.projectCount} New Projects</span> <small>In Last 30 Days</small></div>
              </div>
              <div className='total-income'>
                <span>Total Income:</span>
                <div className='total-count'>{formatCash(item?.value)}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ProjectOverview
