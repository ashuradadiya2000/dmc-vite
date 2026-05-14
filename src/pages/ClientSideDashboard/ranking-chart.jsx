import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid, modifyExportTopGainers, modifyExportTopLosers, textCapitalize, LoadingMessage, SearchEngineList, errorToast } from '../../helper';
import CustomTable from '../../components/table';
import { Link, useLocation, useParams } from 'react-router-dom';
import { KeywordRankingList } from '../../services/client-dashboard';
import { OverlayTrigger, Popover, Spinner, Tooltip } from 'react-bootstrap';
import moment from 'moment';
import { PlanAccessImage, NodataImage, UpgradePlanImage, DashboardViewBtn } from '../../components/icons/icons';
import * as XLSX from 'xlsx';
import SearchSelect from '../../components/select';
import { useSelector } from 'react-redux';
import { getCountriesList } from '../../services/keyword-ranking';
import ToolTipCustom from '../../components/tooltip';
import { CustomModal } from './data';

const KeywordRanking = ({ connectionFlag }) => {
  const { id } = useParams();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const countryUniqueId = search.get('uniqueId');
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const { token } = useSelector((state) => state?.user);
  const [countryList, setCountryList] = useState([]);
  const [selectLocation, setSelectLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [topGainersList, setTopGainersList] = useState([]);
  const [topLosersList, setTopLosersList] = useState([]);
  const [topGainersModal, setTopGainersModal] = useState(false);
  const [topLosersModal, setTopLosersModal] = useState(false);
  const handleCloseTopGainersModal = () => setTopGainersModal(false);
  const handleShowTopGainersModal = () => setTopGainersModal(true);
  const handleCloseTopLosersModal = () => setTopLosersModal(false);
  const handleShowTopLosersModal = () => setTopLosersModal(true);
  const rank_tracker = localStorage.getItem('rank_tracker');
  const table_name = localStorage.getItem('table_name');

  useEffect(() => {
    if (connectionFlag?.is_ranking_setup == 1 && atob(id) && token && rank_tracker === 'true') {
      getAllCountries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table_name, connectionFlag?.is_ranking_setup == 1]);

  const getAllCountries = async () => {
    setDataList([]);
    try {
      const { data, status } = await getCountriesList(atob(id));
      if (status === 200) {
        setCountryList(data?.data);
        if (data?.data?.length > 0) {
          let locationToSelect = data?.data?.find(el => el?.uniqueId === countryUniqueId) || selectedLocation || data?.data?.length > 0 && data?.data?.[0];
          if (locationToSelect) {
            setSelectLocation(locationToSelect);
            fetchRankingData(locationToSelect);
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const fetchRankingData = async (locationData) => {
    setDataList([]);
    try {
      setLoading(true);
      const formdata = new FormData();
      formdata.append('search_engine', locationData?.search_engine);
      formdata.append('country_id', locationData?.country_id);
      formdata.append('location_id', locationData?.location_id);
      const { data, status } = await KeywordRankingList(atob(id), formdata);
      if (status === 200) {
        const progressBarList = data?.data?.serpProgressBar && Object.entries(data?.data?.serpProgressBar)?.map(([keyName, values]) => {
          return {
            keyName,
            values: parseInt(values)
          };
        });
        setDataList({
          ...data?.data,
          progressBarList,
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    const updateList = (listType, modifyFunc, setListFunc) => {
      setListFunc([]);
      const data = modifyFunc(dataList?.[listType], dataList?.dateColumn);
      setListFunc(data);
    };

    if (topGainersModal) {
      updateList('topGainers', modifyExportTopGainers, setTopGainersList);
    }

    if (topLosersModal) {
      updateList('topLosers', modifyExportTopLosers, setTopLosersList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topGainersModal, topLosersModal, dataList]);

  const downloadExcel = (list, filename) => {
    const worksheet = XLSX.utils.json_to_sheet(list);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}_${moment(new Date()).format('DD-MM-YYYY')}.xlsx`);
    setTopLosersModal(false);
    setTopGainersModal(false);
  };

  const chartDataList = {
    series: isArrayValid(dataList?.progressBarList)?.map((ele) => ele?.values ?? ''),
    options: {
      labels: isArrayValid(dataList?.progressBarList)?.map((ele) => textCapitalize(ele?.keyName?.replace("Keyword", "")) ?? ''),
      colors: ['#4FBCA6', '#FD928B', '#DDDDDD'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'right',
      },
      grid: {
        padding: { top: 10, bottom: -30 },
      },
      plotOptions: {
        pie: {
          donut: {
            size: "65%",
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
            chart: {
              height: '250px',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: '300px',
              width: '100%'
            },
          },
        },
        {
          breakpoint: 575,
          options: {
            chart: {
              height: '250px',
              width: '100%'
            },
          },
        }
      ]
    },
  };

  const createColumns = (title) => [
    {
      dataField: 'keyword',
      text: title,
      headerClasses: 'white-space',
      formatter: (_, item) => {
        return (
          <>
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.keyword}</Tooltip>}
            >
              <span className='ranking-keyword-title'>{item?.keyword ? item?.keyword : '-'}</span>
            </OverlayTrigger>
          </>
        )
      },
    },
    {
      dataField: 'href',
      text: 'Url',
      headerClasses: 'ps-3',
      formatter: (_, item) => {
        return (
          <>
            <span onClick={(e) => e.stopPropagation()}>
              {item?.href ? (
                <OverlayTrigger
                  trigger={['focus']}
                  rootClose
                  overlay={
                    <Popover id="popover-contained" className='summary-url'>
                      <Popover.Body>
                        <Link to={item?.href} target="_blank">
                          {item?.href}
                        </Link>
                      </Popover.Body>
                    </Popover>
                  }
                >
                  <button type="button" className="href-link">
                    <i className="ri-link font-size-16"></i>
                  </button>
                </OverlayTrigger>
              ) : (
                <span className="href-link text-dark">
                  <i className="ri-link font-size-16"></i>
                </span>
              )}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'day_1',
      headerClasses: 'white-space',
      text: <>{dataList?.dateColumn?.day_1 ? moment(dataList?.dateColumn?.day_1).format("DD MMM") : ''}</>,
      formatter: (_, item) => {
        return (
          <>
            {item?.days?.day_1 ? item?.days?.day_1 : '-'}
          </>
        )
      },
    },
    {
      dataField: 'day_2',
      headerClasses: 'white-space',
      text: <>{dataList?.dateColumn?.day_2 ? moment(dataList?.dateColumn?.day_2).format("DD MMM") : ''}</>,
      formatter: (_, item) => {
        return (
          <>
            {item?.days?.day_2 ? item?.days?.day_2 : '-'}
          </>
        )
      },
    },
    {
      dataField: 'change',
      text: 'Changes',
      headerClasses: 'white-space',
      formatter: (_, item) => {
        return (
          <>
            {item?.change ? item?.change : '-'}
          </>
        )
      },
    },
    {
      dataField: 'search_volume',
      text: <span className='ranking-search-volume'>s.v<ToolTipCustom values="Search Volume" /></span>,
      headerClasses: 'white-space',
      formatter: (_, item) => {
        return (
          <span className='search-volume'>{item?.search_volume ? formatCash(item?.search_volume) : '-'}</span>
        )
      },
    },
  ];

  const GainersColumns = createColumns('Top Gainers');
  const LosersColumns = createColumns('Top Losers');

  const TopGainersList = isArrayValid(dataList?.topGainers)?.map(item => ({
    ...item?.days,
    ...item
  }));

  const TopLosersList = isArrayValid(dataList?.topLosers)?.map(item => ({
    ...item?.days,
    ...item
  }));

  return (
    <>
      <div className='card mb-0 font-18'>
        <div className={`title-text title-tab-block ${countryList?.length > 0 ? 'py-2' : ''}`}>
          <h6 className='mb-0'>keyword ranking</h6>
          {connectionFlag?.is_ranking_setup == 1 && countryList?.length > 0 &&
            <div className='location-dropdown-ranking'>
              <SearchSelect
                className="border-round"
                options={countryList || []}
                getOptionLabel={(opt) => opt?.uniqueId}
                getOptionValue={(opt) => opt?.uniqueId}
                onChange={(item) => {
                  setSelectLocation(item);
                  fetchRankingData(item);
                }}
                formatOptionLabel={(option) => <SearchEngineList data={option} />}
                value={selectLocation ?? ''}
                placeholder="Select Country"
              />
            </div>
          }
        </div>
        <div className='card-body p-3'>
          {rank_tracker === 'false' ? <UpgradePlanImage /> : connectionFlag?.is_ranking_setup == 1 ? <> {loading ? <LoadingMessage className="page-loading" /> : <>
            <div className='row g-3'>
              <div className='col-md-6 col-xl-4'>
                {dataList?.topGainers?.length > 0 ? <div className='ranking-table-block' style={{ '--color': '#019F7F' }}>
                  {dataList?.dateColumn && <> <CustomTable
                    bootstrap4
                    keyField="id"
                    data={TopGainersList?.slice(0, 5)?.sort((a, b) => a.day_2 - b.day_2) || []}
                    columns={GainersColumns}
                    loading={loading}
                  />
                    <div className="action-btn mt-auto">
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopGainersModal} disabled={dataList?.topGainers?.length > 0 ? false : true} >
                        View All
                      </button>
                    </div>
                  </>}
                </div> :
                  <NodataImage />}
              </div>
              <div className='col-md-6 col-xl-4'>
                {dataList?.topLosers?.length > 0 ? <div className='ranking-table-block' style={{ '--color': '#FD6257' }}>
                  {dataList?.dateColumn && <><CustomTable
                    bootstrap4
                    keyField="id"
                    data={TopLosersList?.slice(0, 5)?.sort((a, b) => a.day_2 - b.day_2) || []}
                    columns={LosersColumns}
                    loading={loading}
                  />
                    <div className="action-btn mt-auto">
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopLosersModal} disabled={dataList?.topLosers?.length > 0 ? false : true} >
                        View All
                      </button>
                    </div>
                  </>}
                </div> :
                  <NodataImage />
                }
              </div>
              <div className='col-md-12 col-xl-4'>
                {loading ?
                  <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                  dataList?.progressBarList?.length > 0 ?
                    <div className='chart-dec-block'>
                      <div id="chart" className='chart-list-wrapper'>
                        <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={250} />
                      </div>
                      <div className='card-status-block mb-2'>
                        <p>Yayyy! Keyword Ranking has been flying smooth!</p>
                      </div>
                      <DashboardViewBtn name='detail' />
                    </div>
                    :
                    <NodataImage />
                }
              </div>
            </div>
          </>}</> : <PlanAccessImage name='detail' />}
        </div>
      </div>
      <CustomModal
        title="Top Gainers"
        show={topGainersModal}
        onHide={handleCloseTopGainersModal}
        downloadExcel={() => downloadExcel(topGainersList, 'Top-Gainers')}
        downloadCsvData={topGainersList}
        csvFilename={`Top-Gainers_${moment(new Date()).format('DD-MM-YYYY')}.csv`}
        tableData={TopGainersList?.sort((a, b) => a.day_2 - b.day_2) || []}
        columns={GainersColumns}
        loading={loading}
      />

      <CustomModal
        title="Top Losers"
        show={topLosersModal}
        onHide={handleCloseTopLosersModal}
        downloadExcel={() => downloadExcel(topLosersList, 'Top-Losers')}
        downloadCsvData={topLosersList}
        csvFilename={`Top-Losers_${moment(new Date()).format('DD-MM-YYYY')}.csv`}
        tableData={TopLosersList?.sort((a, b) => a.day_2 - b.day_2) || []}
        columns={LosersColumns}
        loading={loading}
      />
    </>
  )
}

export default KeywordRanking
