import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../../helper';

const AgeChart = ({ data, loadingData, setPdfData }) => {
  const [ageData, setAgeData] = useState([]);
  const [ageBarData, setAgeBarData] = useState([]);

  useEffect(() => {
    const sortedData = isArrayValid(data)?.sort((a, b) => {
      const ageA = parseInt(a.age.split('-')[0]);
      const ageB = parseInt(b.age.split('-')[0]);
      return ageA - ageB;
    });
    const obj = [
      {
        name: 'Female',
        value: sortedData?.reduce((acc, cur) => acc + (cur?.F ?? 0), 0),
      },
      {
        name: 'Male',
        value: sortedData?.reduce((acc, cur) => acc + (cur?.M ?? 0), 0),
      },
      {
        name: 'Unknown',
        value: sortedData?.reduce((acc, cur) => acc + (cur?.U ?? 0), 0),
      },
    ]
    setAgeData(obj);
    setAgeBarData(sortedData);
    setPdfData((prevData) => ({
      ...prevData,
      ageCircleChat: [...obj],
      ageBarChat: [...sortedData],
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const circleChart = {
    series: ageData?.map((ele) => ele?.value ?? []),
    options: {
      labels: ageData?.map((ele) => ele?.name ?? []),
      colors: ['#FF52DC', '#2DD4F5', '#4F0F61'],
      stroke: {
        width: 2,
        colors: ['#ffffff']
      },
      grid: {
        padding: {
          top: 0,
          bottom: -10,
        }
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
          }
        }
      },
      legend: {
        show: false,
      },
    },
  };
  const chartDataList = {
    series: [{
      name: 'Female',
      data: ageBarData?.map((ele) => ele?.F ?? 0),
    }, {
      name: 'Male',
      data: ageBarData?.map((ele) => ele?.M ?? 0),
    },
    {
      name: 'Unknown',
      data: ageBarData?.map((ele) => ele?.U ?? 0),
    }],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      stroke: {
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        categories: ageBarData?.map((ele) => ele?.age),
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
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
          bottom: -10,
        }
      },
      fill: {
        opacity: 1
      },
      plotOptions: {
        bar: {
          columnWidth: '13px',
        },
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
      legend: {
        formatter: function (seriesName, opts) {
          const total = ageData.reduce((acc, ele) => acc + ele.value, 0);
          const seriesData = ageData.find(ele => ele.name === seriesName);
          if (seriesData) {
            const percentage = ((seriesData.value / total) * 100).toFixed(1);
            return `${seriesName} ${percentage}%`;
          }
          return seriesName;
        }
      },
      colors: ['#FF52DC', '#2DD4F5', '#4F0F61'],
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              height: 200,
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
      <div className='analytics-card card mb-3'>
        <div className='title-text'>
          <h6 className='mb-0'>AGE & GENDER OF ENGAGED AUDIENCE</h6>
        </div>
        {loadingData ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          ageBarData?.length > 0 ?
            <div className='card-body p-3'>
              <div id="agecirclechart" className='chart-list-wrapper'>
                <ReactApexChart options={circleChart?.options} series={circleChart?.series} type='donut' height={230} />
              </div>
              <div id="agechart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={230} />
              </div>
            </div> :
            <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default AgeChart
