import React, { useEffect } from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import moment from 'moment';
import GainersLosers from './components/gainers-losers-table';
import ListTable from './components/list-table';
import { url as globalurl } from '../../../../global';
import LocationDatePicker from '../DatePicker';
import PerFormanceSERP from './components/performance-serp';
import LocationName from '../Details/components/location-name';
import ExportReportKeywordModal from '../../../../components/export-report-keyword';
import { keywordData } from '../data';
import { safeAtob, SerpFeatures } from '../../../../helper';

export default function KeywordRankingReport() {
  const { id } = useParams();
  const project_name = 'https://www.demo.com';
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [checkedAll, setCheckedAll] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [keywordPositionsList, setKeywordPositionsList] = useState([]);
  const [keywordPositionsData, setkeywordPositionsData] = useState([]);

  useEffect(() => {
    if (keywordData) {
      SerpFeatures(keywordData?.keyword_position?.data);
      setKeywordPositionsList(keywordData?.keyword_position?.data);
      setkeywordPositionsData(keywordData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordData]);

  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const [reportToggle, setReportToggle] = useState(false);

  const handleGeneratePdf = async () => {
    try {
      var pdfUrl = globalurl + `/export-demo-ranking-pdf`;
      window.open(pdfUrl, '_blank');
    } catch (error) {
      
    }
  };
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/projects-dashboard">Dashboard</Link></li>
        <li><Link to={window.location.href}>{project_title}</Link></li>
        <li><Link to={`/demo/project/${id}/summary`}>Rankings</Link></li>
        <li>Report</li>
      </div>
      <div className="row mb-3">
        <div className="col-md-12 county-date-block">
          <LocationDatePicker />
          <div className="btn-groups ms-auto">
            <div className="dropdown recheck-dropdown report-dropdown">
              <button className="btn btn-primary btn-sm dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">Export Report</button>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                <li className="dropdown-item" onClick={handleGeneratePdf}>
                  <i className="ri-download-line align-middle me-2"></i> Export PDF
                </li>
                <ExportReportKeywordModal
                  csvdata={keywordPosition}
                  date_column={keywordPositionsData}
                  checkedAll={checkedAll}
                  showExport={showExport}
                  setShowExport={setShowExport}
                  defaultData={keywordPositionsList}
                  selectkeywords={selectkeywords}
                />
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="title-location-block">
        <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
        <LocationName />
      </div>
      <PerFormanceSERP />
      <GainersLosers
        setSearchValue={setSearchValue}
      />
      <div className="gtable keyword-positions-table">
        <ListTable
          data={keywordPositionsList}
          date_column={keywordPositionsData?.date_column}
          setSelectkeywords={setSelectkeywords}
          setKeywordPosition={setKeywordPosition}
          keywordPosition={keywordPosition}
          setCheckedAll={setCheckedAll}
          selectkeywords={selectkeywords}
        />
      </div>
      {reportToggle && (
        <div
          className="bg-overly"
          onClick={() => {
            setReportToggle(false);
          }}
          onMouseEnter={() => setReportToggle(false)}
        ></div>
      )}
    </>
  );
}
