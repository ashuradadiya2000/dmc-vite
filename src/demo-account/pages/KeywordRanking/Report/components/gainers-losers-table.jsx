import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Modal, OverlayTrigger, Popover } from 'react-bootstrap';
import { CSVLink } from 'react-csv';
import * as XLSX from 'xlsx';
import { formatCash, isArrayValid } from '../../../../../helper';
import { Link } from 'react-router-dom';
import { DownloadIcon } from '../../../../../components/icons/icons';
import data from '../json/gainers-losers-table-data.json'; // Import your static data
import ToolTipCustom from '../../../../../components/tooltip';

const GainersLosers = ({ dateColumn, setSearchValue }) => {
  const [topGainersList, setTopGainersList] = useState([]);
  const [topLosersList, setTopLosersList] = useState([]);
  const [topGainersModal, setTopGainersModal] = useState(false);
  const [topLosersModal, setTopLosersModal] = useState(false);

  const handleCloseTopGainersModal = () => setTopGainersModal(false);
  const handleShowTopGainersModal = () => {
    setSearchValue([]);
    setTopGainersModal(true);
  };

  const handleCloseTopLosersModal = () => setTopLosersModal(false);
  const handleShowTopLosersModal = () => {
    setSearchValue([]);
    setTopLosersModal(true)
  };
  useEffect(() => {
    // Load static data from JSON
    setTopGainersList(data.topGainers);
    setTopLosersList(data.topLosers);
  }, []);

  const downloadGainersExcel = (filename) => {
    const worksheet = XLSX.utils.json_to_sheet(topGainersList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}_${moment(new Date()).format('DD-MM-YYYY')}.xlsx`);
    setTopGainersModal(false);
  };

  const downloadLosersExcel = (filename) => {
    const worksheet = XLSX.utils.json_to_sheet(topLosersList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, filename + '_' + moment(new Date()).format('DD-MM-YYYY') + '.xlsx');
    setTopLosersModal(false);
  };

  const getDateFirstKey = () => {
    const yesterday = moment().subtract(1, 'days').format("DD MMM");

    return yesterday;
  };


  const getDateLastKey = () => {
    const today = moment().format("DD MMM");

    return today;
  };

  return (
    <>
      <div className="row mt-4">
        <div className="col-lg-6 mb-4">
          <div className="card h-100 mb-0">
            <div className="card-body height-100">
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Top Gainers <ToolTipCustom values="Here are the keywords that have propelled your website's rankings to new heights." /></th>
                      <th width="120" className="pl-25">Url <ToolTipCustom values="Track how your site appears in search results." /></th>
                      {getDateFirstKey() && <th>{getDateFirstKey()}</th>}
                      {getDateLastKey() && <th>{getDateLastKey()}</th>}
                      <th width="120">Changes <ToolTipCustom values="The section “Ranking Changes” allows you to see all the changes in the keyword positions of your website between two different dates." /></th>
                      <th width="120">Search Vol. <ToolTipCustom values="Get the average monthly search volume for a specific keyword." /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {isArrayValid(topGainersList)?.slice(0, 5).map((item, index) => (
                      <tr key={index}>
                        <td className="text-nowrap">{item?.keyword}</td>
                        <td>
                          <span onClick={(e) => e.stopPropagation()}>
                            {item?.href ? (
                              <OverlayTrigger
                                trigger={['focus']}
                                rootClose
                                overlay={
                                  <Popover id="popover-contained">
                                    <Popover.Body>
                                      <span className="blue">{item?.href}</span>
                                    </Popover.Body>
                                  </Popover>
                                }>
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
                        <td>{Object.values(item?.days)?.[0] === "0" ? '-' : Object.values(item?.days)?.[0]}</td>
                        <td>{Object.values(item?.days).slice(-1)?.[0] === "0" ? "-" : Object.values(item?.days).slice(-1)?.[0]}</td>
                        <td><i className="ri-arrow-up-s-fill is_success"></i> {Math.abs(item?.change)}</td>
                        <td>{formatCash(item?.search_volume)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-end mt-auto">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleShowTopGainersModal}
                  disabled={topGainersList.length === 0}>
                  View All
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mb-4">
          <div className="card h-100 mb-0">
            <div className="card-body height-100">
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead>
                    <tr>
                      <th>Top Losers <ToolTipCustom values="Keywords that have lost their rankings." /></th>
                      <th width="120" className="pl-25">Url <ToolTipCustom values="Track how your site appears in search results." /></th>
                      {getDateFirstKey() && <th>{getDateFirstKey()}</th>}
                      {getDateLastKey() && <th>{getDateLastKey()}</th>}
                      <th width="120">Changes <ToolTipCustom values="The section “Ranking Changes” allows you to see all the changes in the keyword positions of your website between two different dates." /></th>
                      <th width="120">Search Vol. <ToolTipCustom values="Get the average monthly search volume for a specific keyword." /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {isArrayValid(topLosersList)?.slice(0, 5).map((item, index) => (
                      <tr key={index}>
                        <td className="text-nowrap">{item?.keyword}</td>
                        <td>
                          <span onClick={(e) => e.stopPropagation()}>
                            {item?.href ? (
                              <OverlayTrigger
                                trigger={['focus']}
                                rootClose
                                overlay={
                                  <Popover id="popover-contained">
                                    <Popover.Body>
                                      <span className="blue">{item?.href}</span>
                                    </Popover.Body>
                                  </Popover>
                                }>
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
                        <td>{Object.values(item?.days)?.[0] === "0" ? '-' : Object.values(item?.days)?.[0]}</td>
                        <td>{Object.values(item?.days).slice(-1)?.[0] === "0" ? "-" : Object.values(item?.days).slice(-1)?.[0]}</td>
                        <td><i className="ri-arrow-up-s-fill is_success"></i> {Math.abs(item?.change)}</td>
                        <td>{formatCash(item?.search_volume)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-end mt-auto">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleShowTopLosersModal}
                  disabled={topLosersList.length === 0}>
                  View All
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Gainers Modal */}
      <Modal
        backdropClassName="backdrop-overly"
        className="top-keyword-modal"
        show={topGainersModal}
        onHide={handleCloseTopGainersModal}
        size={'lg'}
        centered >
        <div className="modal-header ghead">
          <h5 className="modal-title">Top Gainers</h5>
          <button type="button" className="btn-close" onClick={handleCloseTopGainersModal}></button>
        </div>
        <div className="modal-body">
          <div className="btn-group-block">
            <button
              type="button"
              onClick={() => downloadGainersExcel('Top-Gainers')}
              className="btn btn-primary btn-sm"
            ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
              Export Excel
            </button>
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
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th>Keywords</th>
                  <th>Url</th>
                  {getDateFirstKey() && <th>{getDateFirstKey()}</th>}
                  {getDateLastKey() && <th>{getDateLastKey()}</th>}
                  <th>Changes</th>
                  <th>Search Vol.</th>
                </tr>
              </thead>
              <tbody>
                {topGainersList.map((item, index) => (
                  <tr key={index}>
                    <td className="text-nowrap">{item?.keyword}</td>
                    <td>
                      <span onClick={(e) => e.stopPropagation()}>
                        {item?.href ? (
                          <OverlayTrigger
                            trigger={['focus']}
                            rootClose
                            overlay={
                              <Popover id="popover-contained">
                                <Popover.Body>
                                  <span className="blue">{item?.href}</span>
                                </Popover.Body>
                              </Popover>
                            }>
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
                    <td>{Object.values(item?.days)?.[0] === "0" ? '-' : Object.values(item?.days)?.[0]}</td>
                    <td>{Object.values(item?.days).slice(-1)?.[0] === "0" ? "-" : Object.values(item?.days).slice(-1)?.[0]}</td>
                    <td><i className="ri-arrow-up-s-fill is_success"></i> {Math.abs(item?.change)}</td>
                    <td>{formatCash(item?.search_volume)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Modal>

      {/* Top Losers model */}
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
              <button
                type="button"
                onClick={() => downloadLosersExcel('Top-Losers')}
                className="btn btn-primary btn-sm"
              ><i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
                Export Excel
              </button>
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
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr>
                    <th>Top Losers <ToolTipCustom values="Here are the keywords that caused a decline in your website's rankings and take immediate action to regain your online visibility." /></th>
                    <th width="120" className="pl-25"> Url <ToolTipCustom values="Track how your site appears in search results. The number on the right shows the frequency of URL changes in search rankings. When you see a blue icon next to a site, it means that the search results led you to that specific URL. On the other hand, if you come across a grey icon, it signifies that the site was not found in the search results. Lastly, if you encounter a red icon, it means that the site appeared in the search engine results page (SERP), but not with the exact URL matching your specified target link for this particular keyword." /></th>
                    {/* <th width="120">Position <ToolTipCustom values="See where your domain/URL stands in search engine rankings for the chosen keyword. Monitor your ranking position and improve your SEO strategy accordingly."/></th> */}
                    {getDateFirstKey() && <th>{getDateFirstKey()}</th>}
                    {getDateLastKey() && <th>{getDateLastKey()}</th>}
                    <th width="120">Changes <ToolTipCustom values="The section “Ranking Changes” allows you to see all the changes in the keyword positions of your website between two different dates." /></th>
                    <th width="120">Search Vol. <ToolTipCustom values="Get the average monthly search volume for a specific keyword. This data is obtained from Google Keyword Planner, ensuring accuracy and reliability in understanding keyword popularity." /></th>
                  </tr>
                </thead>
                <tbody>
                  {isArrayValid(topLosersList).map((item, index) => (
                    <tr key={index}>
                      <td className="text-nowrap">{item?.keyword}</td>
                      <td>
                        <span onClick={(e) => e.stopPropagation()}>
                          {item?.href ? (
                            <OverlayTrigger
                              trigger={['focus']}
                              rootClose
                              overlay={
                                <Popover id="popover-contained">
                                  <Popover.Body>
                                    <span className="blue">{item?.href}</span>
                                  </Popover.Body>
                                </Popover>
                              }>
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
                      <td>{Object.values(item?.days)?.[0] === "0" ? '-' : Object.values(item?.days)?.[0]}</td>
                      <td>{Object.values(item?.days).slice(-1)?.[0] === "0" ? "-" : Object.values(item?.days).slice(-1)?.[0]}</td>
                      <td><i className="ri-arrow-up-s-fill is_success"></i> {Math.abs(item?.change)}</td>
                      <td>{formatCash(item?.search_volume)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
};

export default GainersLosers;
