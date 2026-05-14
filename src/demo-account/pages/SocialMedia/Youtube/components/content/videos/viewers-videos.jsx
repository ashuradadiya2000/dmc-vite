import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid, selectOptionsConvert, textCapitalize } from '../../../../../../../helper';
import SearchSelect from '../../../../../../../components/select';
import ExportTableData from '../../../../../../../components/common-table';
import { useParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import useMediaQuery from '../../../../../../../helper/useMediaQuery';
import { viewSourceData } from '../../data';

const ViewersVideos = ({ activeTab }) => {
  const isMobile = useMediaQuery(768);
  const [selectViewers, setSelectViewers] = useState({
    value: 'all',
    label: 'all'
  });
  const [chartData, setChartData] = useState([]);
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (activeTab) {
      const filteredData = viewSourceData?.filter(item => item.statusname === selectViewers?.value);
      setChartData(filteredData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, selectViewers]);

  const chartDataList = {
    series: isArrayValid(chartData)?.map((ele) => ele?.views ?? ''),
    options: {
      labels: isArrayValid(chartData)?.map((ele) => ele?.name?.replaceAll('_', ' ') ?? ''),
      colors: ['#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000', '#B50304', '#F3654A', '#FF8E8E', '#7B7B7B', '#000000'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'right',
        offsetX: -5,
        show: false
      },
      grid: {
        padding: { top: 0, bottom: 0 },
      },
      plotOptions: {
        pie: {
          donut: {
            size: "55%",
            labels: {
              show: false,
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
            legend: {
              position: 'bottom',
            },
            chart: {
              height: '300px',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '300px',
            },
          },
        }
      ]
    },
  };

  const viewersList = ["all", "external", "advertising", "browse_features", "channel_pages", "other_youtube_features", "youtube_search"]

  const viewersData = selectOptionsConvert(viewersList);

  const viewersSelect = () => {
    return (
      <SearchSelect
        options={viewersData || []}
        getOptionLabel={(opt) => opt?.label}
        getOptionValue={(opt) => opt.value}
        value={selectViewers ?? ''}
        onChange={(item) => {
          setSelectViewers(item);
        }}
        placeholder="Select Viewers"
        maxMenuHeight={150}
        formatOptionLabel={viewersData => (
          <div className="project-item">
            <span>{textCapitalize(viewersData?.label?.replaceAll('_', ' '))}</span>
          </div>
        )}
        className="viewers-dropdown"
      />
    )
  }

  return (
    <>
      <div className='card mb-0 viewers-cards'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>how viewers find your videos</h6>
          {chartData?.length > 0 && <ExportTableData
            csvdata={chartData?.rows}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="viewers_youtube"
          />}
        </div>
        <div className='card-body p-3'>
          {!isMobile && <div className='row'>
            <div className='col-md-5 ms-auto'>
              {viewersSelect()}
            </div>
          </div>}
          <div className='row h-100'>
            <div className='col-md-7'>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={263} />
              </div>
            </div>
            <div className='col-md-5'>
              {isMobile && viewersSelect()}
              <div className='coreweb-legend'>
                {isArrayValid(chartDataList?.options?.labels)?.map((el, index) => (
                  <div className='coreweb-legend-series' key={index}>
                    <span className='coreweb-legend-marker' style={{ "--color": chartDataList?.options?.colors?.[index] }}></span>
                    <span className='coreweb-legend-text'>{el?.replaceAll('_', ' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewersVideos
