import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { formatCash, isArrayValid, modifyExportTopGainers, modifyExportTopLosers, SearchEngineList } from '../../../helper';
import CustomTable from '../../../components/table';
import { Modal, OverlayTrigger, Popover, Spinner, Tooltip } from 'react-bootstrap';
import moment from 'moment';
import { DownloadIcon} from '../../../components/icons/icons';
import { CSVLink } from 'react-csv';
import * as XLSX from 'xlsx';
import SearchSelect from '../../../components/select';
import ToolTipCustom from '../../../components/tooltip';
import keywordRankingData from '../ClientSideDashboard/json/ranking-chart-data.json';
import { countryData } from '../KeywordRanking/data';

const KeywordRanking = () => {
  const [countryList, setCountryList] = useState([]);
  const [selectLocation, setSelectLocation] = useState(null);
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
  useEffect(() => {
    setCountryList(countryData);
  }, []);
  useEffect(() => {
    // Set default to India if it exists in the countryList
    const defaultCountry = countryList.find(country => country.countryCode === 'US'); // Assuming 'IN' is India's uniqueId
    if (defaultCountry) {
      setSelectLocation(defaultCountry);
    }
  }, [countryList]);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);

      const progressBarList = keywordRankingData?.serpProgressBar && Object.entries(keywordRankingData?.serpProgressBar)?.map(([keyName, values]) => {
        return {
          keyName,
          values: parseInt(values)
        };
      });

      setDataList({
        ...keywordRankingData,
        progressBarList,
      });

      setLoading(false);
    };

    fetchData();
  }, []);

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
  }, [topGainersModal, topLosersModal, dataList]);

  const CustomModal = ({ title, show, onHide, downloadExcel, downloadCsvData, csvFilename, tableData, columns, loading }) => (
    <Modal
      backdropClassName="backdrop-overly"
      className="top-keyword-modal"
      show={show}
      onHide={onHide}
      size={'lg'}
      centered
    >
      <>
        <div className="modal-header ghead">
          <h5 className="modal-title">{title}</h5>
          <button type="button" className="btn-close" onClick={onHide}></button>
        </div>
        <div className="modal-body">
          <div className="btn-group-block">
            <button
              type="button"
              onClick={downloadExcel}
              className="btn btn-primary btn-sm"
            >
              <i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
              Export Excel
            </button>
            <CSVLink
              data={downloadCsvData}
              filename={csvFilename}
              className="btn btn-primary btn-sm"
              onClick={onHide}
            >
              <i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
              Export CSV
            </CSVLink>
          </div>
          <div className='ranking-table-modal' style={{ '--color': '#019F7F' }}>
            <CustomTable
              bootstrap4
              keyField="id"
              data={tableData}
              columns={columns}
              loading={loading}
            />
          </div>
        </div>
      </>
    </Modal>
  );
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
      labels: ['Positive', 'Negative', 'No Change'],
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
              {item?.href > 0 ? (
                <OverlayTrigger
                  trigger={['focus']}
                  rootClose
                  overlay={
                    <Popover id="popover-contained" className='summary-url'>
                      <Popover.Body>
                        <span className="blue">{item?.href}</span>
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
      headerClasses: 'white-space',
      text: <>{moment().subtract(1, 'days').format("DD MMM")}</>,
      formatter: (_, item) => {
        return (
          <>
            {item?.days?.day_1 ? item?.days?.day_1 : '-'}
          </>
        )
      },
    },
    {
      headerClasses: 'white-space',
      text: <>{moment().format("DD MMM")}</>,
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

  return (
    <>
      <div className='card mb-0 font-18'>
        <div className={`title-text title-tab-block ${countryList?.length > 0 ? 'py-2' : ''}`}>
          <h6 className='mb-0'>keyword ranking</h6>
          {countryList?.length > 0 && (
            <div className='location-dropdown-ranking'>
              <SearchSelect
                className="border-round"
                options={countryList || []}
                getOptionLabel={(opt) => opt?.uniqueId}
                getOptionValue={(opt) => opt?.uniqueId}
                onChange={(item) => {
                  setSelectLocation(item);
                }}
                formatOptionLabel={(option) => <SearchEngineList data={option} />}
                value={selectLocation ?? ''}
                placeholder="Select Country"
              />
            </div>
          )}
        </div>
        <div className='card-body p-3'>
          {loading ? <div className="page-loading"><Spinner animation="border" variant="secondary" /></div> : <>
            <div className='row g-3'>
              <div className='col-md-4'>
                <div className='ranking-table-block' style={{ '--color': '#019F7F' }}>
                  {dataList?.dateColumn ? <> <CustomTable
                    bootstrap4
                    keyField="id"
                    data={dataList?.topGainers?.slice(0, 5) || []}
                    columns={GainersColumns}
                    loading={loading}
                  />
                    <div className="action-btn mt-auto">
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopGainersModal} disabled={dataList?.topGainers?.length > 0 ? false : true} >
                        View All
                      </button>
                    </div>
                  </> : <div className='page-loading'><h6>No results found</h6></div>}
                </div>
              </div>
              <div className='col-md-4'>
                <div className='ranking-table-block' style={{ '--color': '#FD6257' }}>
                  {dataList?.dateColumn ? <><CustomTable
                    bootstrap4
                    keyField="id"
                    data={dataList?.topLosers?.slice(0, 5) || []}
                    columns={LosersColumns}
                    loading={loading }
                  />
                    <div className="action-btn mt-auto">
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopLosersModal} disabled={dataList?.topLosers?.length > 0 ? false : true} >
                        View All
                      </button>
                    </div>
                  </> : <div className='page-loading'><h6>No results found</h6></div>}
                </div>
              </div>
              <div className='col-md-12 col-xl-4'>
                {loading ?
                  <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
                  dataList?.progressBarList?.length > 0 ?
                    <div className='chart-dec-block'>
                      <div id="chart" className='chart-list-wrapper'>
                        <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={250} />
                      </div>
                      <div className='card-status-block'>
                        {/* {95 ? <img src={require('../../assets/images/extreme-happy.webp')} /> : 50 ? <img src={require('../../assets/images/happy.gif')} /> : <img src={require('../../assets/images/sad.gif')} />} */}
                        <p>Yayyy! Keyword Ranking has been flying smooth!</p>
                      </div>
                    </div>
                    :
                    <div className='page-loading'><h6>No results found</h6></div>
                }
              </div>
            </div>
          </>}
        </div>
      </div >
      <CustomModal
        title="Top Gainers"
        show={topGainersModal}
        onHide={handleCloseTopGainersModal}
        downloadExcel={() => downloadExcel(topGainersList, 'Top-Gainers')}
        downloadCsvData={topGainersList}
        csvFilename={`Top-Gainers_${moment(new Date()).format('DD-MM-YYYY')}.csv`}
        tableData={dataList?.topGainers || []}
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
        tableData={dataList?.topLosers || []}
        columns={LosersColumns}
        loading={loading}
      />
    </>
  )
}

export default KeywordRanking