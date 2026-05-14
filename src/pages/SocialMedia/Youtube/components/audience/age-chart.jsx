import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { formatCash, isArrayValid } from '../../../../../helper';
import ExportTableData from '../../../../../components/common-table';
import { YoutubeAgeGender } from '../../../../../services/youtube';
import moment from 'moment';

const AgeCharts = ({ acccountConnect, selectCustomDate }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [ageData, setAgeData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (acccountConnect) {
      GetYoutubeAgeGender();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acccountConnect, selectCustomDate]);

  const GetYoutubeAgeGender = async () => {
    try {
      setLoading(true);
      var { data, status } = await YoutubeAgeGender(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'));
      if (status === 200) {
        const dataList = data?.data && Object.entries(data?.data)?.map(([age, value]) => {
          return {
            age,
            ...value
          };
        });
        const sortedData = isArrayValid(dataList)?.sort((a, b) => {
          const ageA = parseInt(a.age.split('-')[0]);
          const ageB = parseInt(b.age.split('-')[0]);
          return ageA - ageB;
        });
        const obj = [
          {
            name: 'Female',
            value: sortedData?.reduce((acc, cur) => acc + (cur?.female ?? 0), 0),
          },
          {
            name: 'Male',
            value: sortedData?.reduce((acc, cur) => acc + (cur?.male ?? 0), 0),
          },
          {
            name: 'Unknown',
            value: sortedData?.reduce((acc, cur) => acc + (cur?.user_specified ?? 0), 0),
          },
        ]
        setAgeData(obj);
        setChartData(sortedData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  const chartDataList = {
    series: [{
      name: 'Female',
      data: isArrayValid(chartData)?.map((ele) => ele?.female ?? 0),
    }, {
      name: 'Male',
      data: isArrayValid(chartData)?.map((ele) => ele?.male ?? 0),
    },
    {
      name: 'Unknown',
      data: chartData?.map((ele) => ele?.user_specified ?? 0),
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
        categories: isArrayValid(chartData)?.map((ele) => ele?.age),
      },
      yaxis: {
        // forceNiceScale: true,
        labels: {
          formatter: function (value) {
            return value;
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
          horizontal: true,
          barHeight: '13px',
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
      <div className='analytics-card card mb-0 youtube-age-gender'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>age & gender of engaged audience</h6>
          {chartData?.length > 0 && <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="age_gender_youtube"
          />}
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          chartData?.length > 0 ?
            <div className='card-body p-3'>
              <div id="agecharts" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='bar' height={483} />
              </div>
            </div> :
            <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default AgeCharts
