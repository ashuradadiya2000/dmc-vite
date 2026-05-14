import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import SuggestionsIcon from "../../../../../assets/images/suggestion.png";

const MetaTitlesChart = ({ data, metaTitleList, titleLoading, handleCollapse, handleSeoFilter }) => {
  const [titleData, setTitleData] = useState(null);

  useEffect(() => {
    if (data) {
      setTitleData(data)
    }
  }, [data])

  const chartData = {
    series: [metaTitleList?.titleErrorPR ?? 0, metaTitleList?.titleWarningPR ?? 0, metaTitleList?.titleSuggestionPR ?? 0, metaTitleList?.titlePassedPR ?? 0],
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
        show: false,
        width: 0,
        colors: ['transparent']
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        show: true,
        padding: { top: -5, bottom: -10, left: -5, right: -5 },
      },
      plotOptions: {
        pie: {
          donut: {
            size: "83%",
            borderRadius: 7,
            labels: {
              show: true,
              name: {
                show: false,
              },
              value: {
                show: true,
                offsetY: 7,
              },

              total: {
                show: true,
                label: "",
                // formatter: function (w) {
                //   const errorValue = w?.config?.series[0];
                //   //  + '%'
                //   return errorValue;
                // }
              },
            },
          },
        },
      },
      legend: {
        show: false
      },
      tooltip: {
        theme: 'light',
        custom: function ({ series, seriesIndex, dataPointIndex, w }) {
          const seriesName = w.globals.seriesNames[seriesIndex];
          let message = '';
          if (seriesName === 'series-1') {
            message = `<div class="apexcharts-tooltip-title" style="--bg-color: #f15249a6;"><img src=${ErrorsIcon} alt="Errors"/><strong>${titleData?.totalError ?? 0}</strong> Total Errors Found</div>
              <ul class="apexcharts-list-tooltip" style="--bg-color: #f15249a6;">
                <li><img src=${ErrorsIcon} alt="Errors"/>Missing Meta Title<span> ${titleData?.errors?.title_miss_error_count ?? 0}</span></li>
                <li><img src=${ErrorsIcon} alt="Errors"/>Duplicate Meta Title<span> ${titleData?.errors?.title_dup_error_count ?? 0}</span></li>
              </ul>
            `;
          } else if (seriesName === 'series-2') {
            message = `<div class="apexcharts-tooltip-title" style="--bg-color: #f0c419a6;"><img src=${WarningsIcon} alt="Warnings"/><strong>${titleData?.totalWarning ?? 0}</strong> Total Warnings Found</div>
                            
            <ul class="apexcharts-list-tooltip" style="--bg-color: #f0c419a6;">
                <li><img src=${WarningsIcon} alt="Warnings"/>Over 60 Character<span> ${titleData?.warnings?.title_below_thirty_char_war_count ?? 0}</span></li>
                <li><img src=${WarningsIcon} alt="Warnings"/>Below 30 Character<span> ${titleData?.warnings?.title_over_sixty_char_war_count ?? 0}</span></li>
                <li><img src=${WarningsIcon} alt="Warnings"/>Meta Title Same As H1<span> ${titleData?.warnings?.title_same_h1_war_count ?? 0}</span></li>
              </ul>`;
          } else if (seriesName === 'series-3') {
            message = `<div class="apexcharts-tooltip-title" style="--bg-color: #c989ffa6;"><img src=${SuggestionsIcon} alt="Suggestions"/><strong>${titleData?.totalSuggestion ?? 0}</strong> Total Suggestion Found</div>
                            <ul class="apexcharts-list-tooltip" style="--bg-color: #c989ffa6;">
                <li><img src=${SuggestionsIcon} alt="Suggestions"/>Irrelevant Title<span> ${titleData?.suggestions?.irrelevant_title_sug_count ?? 0}</span></li>
              </ul>`;
          } else if (seriesName === 'series-4') {
            message = `<div class="apexcharts-tooltip-title" style="--bg-color: #5ec86a99;"> <strong>${titleData?.totalPass}</strong> Total Passed Found</div>
              <ul class="apexcharts-list-tooltip">
                <li>Passed<span> ${titleData?.pass?.title_pass_count ?? 0}</span></li>
              </ul>`;
          }

          return `<div class='title-apexcharts-custom-tooltip'>${message}</div>`;
        }
      },
      responsive: [
        {
          breakpoint: 1499,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        }
      ],
      colors: ['#ad0e0e', '#f29c1f', '#7B11A2', '#5bd982'],
      fill: {
        opacity: 1
      },
    },
  };

  return (
    <>
      {titleLoading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='title-chart'>
          <div className="text-center">
            <div id="chart" className='chart-list-wrapper'>
              <ReactApexChart options={chartData?.options} series={chartData?.series} type='donut' height={120} width={120} />
            </div>
            <a href='#title' className='btn btn-gray btn-sm mt-3' onClick={() => { handleSeoFilter("all_issues"); handleCollapse("title") }}>View Details</a>
          </div>
        </div>
      }
    </>
  )
}

export default MetaTitlesChart
