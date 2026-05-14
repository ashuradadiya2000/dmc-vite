import { useEffect, useState } from 'react';
import moment from 'moment';
import { Modal, OverlayTrigger, Popover } from 'react-bootstrap';
import { CSVLink } from 'react-csv';
import * as XLSX from 'xlsx';
import { formatCash, isArrayValid, LoadingMessage, modifyExportTopGainers, modifyExportTopLosers } from '../../../../helper';
import { Link } from 'react-router-dom';
import ToolTipCustom from '../../../../components/tooltip';
import { DownloadIcon } from '../../../../components/icons/icons';

const GainersLosers = ({ detailsEventsList, dateColumn, loading }) => {
  const [topGainersList, setTopGainersList] = useState([]);
  const [topLosersList, setTopLosersList] = useState([]);
  const [topGainersModal, setTopGainersModal] = useState(false);
  const [topLosersModal, setTopLosersModal] = useState(false);
  const handleCloseTopGainersModal = () => setTopGainersModal(false);
  const handleShowTopGainersModal = () => setTopGainersModal(true);
  const handleCloseTopLosersModal = () => setTopLosersModal(false);
  const handleShowTopLosersModal = () => setTopLosersModal(true);

  useEffect(() => {
    if (topGainersModal) {
      setTopGainersList([]);
      let topGainers_data = modifyExportTopGainers(detailsEventsList?.topGainers, dateColumn);
      setTopGainersList(topGainers_data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topGainersModal, detailsEventsList?.topGainers])

  useEffect(() => {
    if (topLosersModal) {
      setTopLosersList([]);
      let topLosers_data = modifyExportTopLosers(detailsEventsList?.topLosers, dateColumn);
      setTopLosersList(topLosers_data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topLosersModal, detailsEventsList?.topLosers])

  const downloadGainersExcel = (filename) => {
    const worksheet = XLSX.utils.json_to_sheet(topGainersList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, filename + '_' + moment(new Date()).format('DD-MM-YYYY') + '.xlsx');
    setTopGainersModal(false);
  };

  const downloadLosersExcel = (filename) => {
    const worksheet = XLSX.utils.json_to_sheet(topLosersList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, filename + '_' + moment(new Date()).format('DD-MM-YYYY') + '.xlsx');
    setTopLosersModal(false);
  };

  const KeywordTable = ({ title, tooltip, dataList, dateColumn, changeIconType, changeIconClass, limit, }) => {
    const tableData = limit ? isArrayValid(dataList)?.slice(0, limit) : isArrayValid(dataList);
    return (
      <div className="table-responsive">
        <table className="table mb-0">
          <thead>
            <tr>
              <th> {title} <ToolTipCustom values={tooltip} /> </th>
              <th width="120" className="pl-25"> Url <ToolTipCustom values="This provides valuable insights into how your site is discovered in search results. The number displayed on the right indicates the count of any changes made to your site's URL within the search results. A blue icon signifies that the site was discovered through the corresponding URL, while a grey icon indicates that the site couldn't be found in search results. On the other hand, a red icon suggests that the site was located on the Search Engine Results Page (SERP) by a URL unrelated to the specified target link for this particular keyword." /> </th>
              {Object.values(dateColumn || {})?.map((val, idx) => (
                <th key={idx}>{moment(val).format("DD MMM")}</th>
              ))}
              <th width="120"> Changes <ToolTipCustom values="The section “Ranking Changes” allows you to see all the changes in the keyword positions of your website between two different dates." /> </th>
              <th width="120"> Search Vol. <ToolTipCustom values="Get the monthly search volume for a specific keyword. This valuable insight is based on data from Google Keyword Planner, providing you with an average number of searches each month." /> </th>
            </tr>
          </thead>
          <tbody>
            {isArrayValid(tableData)?.map((item, index) => {
              const newUrl = item?.href && new URL(item?.href);
              return (
                <tr key={index}>
                  <td className="text-nowrap">{item?.keyword}</td>
                  <td>
                    <span onClick={(e) => e.stopPropagation()}>
                      {item?.href ? (
                        <OverlayTrigger
                          trigger={["focus"]}
                          rootClose
                          overlay={
                            <Popover id="popover-contained" className="summary-url">
                              <Popover.Body>
                                <Link to={newUrl?.origin} target="_blank">
                                  {newUrl?.origin}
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
                  </td>

                  {Object.values(dateColumn || {})?.map((val, idx) => {
                    const daykey = item?.days?.[`day_${idx + 1}`];
                    return (
                      <td key={idx}>
                        {daykey ? <span>{parseInt(daykey)}</span> : "-"}
                      </td>
                    );
                  })}
                  <td>
                    <i className={`${changeIconType} ${changeIconClass}`}></i>
                    {Math.abs(item?.change)}
                  </td>
                  <td>{formatCash(item?.search_volume)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };
  return (
    <>
      <div className="row mt-4">
        <div className="col-lg-6 mb-4">
          <div className="card h-100 mb-0">
            <div className="card-body height-100">
              {loading ? (
                <LoadingMessage className="page-loading" />
              ) : dateColumn ? <>
                <KeywordTable
                  title="Top Gainers"
                  tooltip="Get the keywords that have propelled your site to new heights in search engine results."
                  dataList={detailsEventsList?.topGainers}
                  dateColumn={dateColumn}
                  changeIconType="ri-arrow-up-s-fill"
                  changeIconClass="is_success"
                  limit={5}
                />
                <div className="text-end mt-auto">
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopGainersModal} disabled={detailsEventsList?.topGainers?.length > 0 ? false : true} > View All </button>
                </div>
              </> : (
                <div className='page-loading'>No Data Found</div>
              )}
            </div>
          </div>
        </div>
        <div className="col-lg-6 mb-4">
          <div className="card h-100 mb-0">
            <div className="card-body height-100">
              {loading ? (
                <LoadingMessage className="page-loading" />
              ) : dateColumn ? <>
                <KeywordTable
                  title="Top Losers"
                  tooltip="It refers to the keywords for which your website's rankings have experienced a decline."
                  dataList={detailsEventsList?.topLosers}
                  dateColumn={dateColumn}
                  changeIconType="ri-arrow-down-s-fill"
                  changeIconClass="is_danger"
                  limit={5}
                />
                <div className="text-end mt-auto">
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShowTopLosersModal} disabled={detailsEventsList?.topLosers?.length > 0 ? false : true} >
                    View All
                  </button>
                </div>
              </> : (
                <div className='page-loading'>No Data Found</div>
              )}
            </div>
          </div>
        </div>
      </div >
      {dateColumn ? <>
        <Modal
          backdropClassName="backdrop-overly"
          className="top-keyword-modal"
          show={topGainersModal}
          onHide={handleCloseTopGainersModal}
          size={'lg'}
          centered
        >
          <>
            <div className="modal-header ghead">
              <h5 className="modal-title">Top Gainers</h5>
              <button type="button" className="btn-close" onClick={handleCloseTopGainersModal} ></button>
            </div>
            <div className="modal-body">
              <div className="btn-group-block">
                <button type="button" onClick={() => downloadGainersExcel('Top-Gainers')} className="btn btn-primary btn-sm" ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i> Export Excel </button>
                <CSVLink
                  data={topGainersList}
                  filename={`Top-Gainers_${moment(new Date()).format('DD-MM-YYYY')}.csv`}
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setTopGainersModal(false);
                  }}
                ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
                  Export CSV
                </CSVLink>
              </div>
              <KeywordTable
                title="Top Gainers"
                tooltip="Get the keywords that have propelled your site to new heights in search engine results."
                dataList={detailsEventsList?.topGainers}
                dateColumn={dateColumn}
                changeIconType="ri-arrow-up-s-fill"
                changeIconClass="is_success"
              />
            </div>
          </>
        </Modal>
        <Modal
          backdropClassName="backdrop-overly"
          className="top-keyword-modal"
          show={topLosersModal}
          onHide={handleCloseTopLosersModal}
          size={'lg'}
          centered
        >
          <>
            <div className="modal-header ghead">
              <h5 className="modal-title">Top Losers</h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleCloseTopLosersModal}
              ></button>
            </div>
            <div className="modal-body">
              <div className="btn-group-block">
                <button type="button" onClick={() => downloadLosersExcel('Top-Losers')} className="btn btn-primary btn-sm" ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i> Export Excel </button>
                <CSVLink
                  data={topLosersList}
                  filename={`Top-Losers_${moment(new Date()).format('DD-MM-YYYY')}.csv`}
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setTopLosersModal(false);
                  }}
                ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
                  Export CSV
                </CSVLink>
              </div>
              <KeywordTable
                title="Top Losers"
                tooltip="It refers to the keywords for which your website's rankings have experienced a decline."
                dataList={detailsEventsList?.topLosers}
                dateColumn={dateColumn}
                changeIconType="ri-arrow-down-s-fill"
                changeIconClass="is_danger"
              />
            </div>
          </>
        </Modal>
      </> : ''}
    </>
  );
};

export default GainersLosers;