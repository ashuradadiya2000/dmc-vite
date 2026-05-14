import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { modifyExportResearch } from '../../helper';
import ExportModal from '../export-modal';
import { ExportIcon } from '../icons/icons';

const ExportResearchKeyword = ({ showExport, setShowExport, csvdata, pageName, insightData, checkedAll, defaultData, selectkeywords = () => { }, insightDefaultData }) => {
  const [keywords, setKeywords] = useState([]);
  const [filetype, setFiletype] = useState(null);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setKeywords([]);
    if (insightData && selectkeywords?.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }
  }
  const handleShow = () => setShowExport(true);

  useEffect(() => {
    if (showExport) {
      setKeywords([]);
      if (insightData) {
        let data = csvdata;
        let sheet_data = modifyExportResearch(defaultData, pageName);
        let sheet_data_custom = modifyExportResearch(data, pageName);
        if (!checkedAll && data?.length > 0) {
          setKeywords(sheet_data_custom)
          return
        } else {
          setKeywords(sheet_data);
        }

      } else {
        let sheet_data = modifyExportResearch(csvdata, pageName);
        setKeywords(sheet_data)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport])

  const handleChangeFile = (name) => {
    setFiletype(name)
  }
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(keywords);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, (pageName ? pageName : 'keyword') + '_' + moment(new Date()).format("DD-MM-YYYY") + ".xlsx");
    setKeywords([]);
    setShowExport(false);
    setFiletype(null);
    if (insightData && selectkeywords?.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }
  };
  return (
    <>
      <button type="button" disabled={insightData ? selectkeywords?.length == 0 : csvdata?.length == 0} className={`btn ${(insightDefaultData || insightData) ? 'btn-primary btn-sm gap-2' : 'view-all-btn'}`} onClick={handleShow}>
        <ExportIcon fill={(insightData || insightDefaultData) ? '#ffffff' : '#344459'} /> Export
      </button>
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={keywords?.length > 0 ? keywords : []}
        page_name={pageName ? pageName : 'keyword'}
      />
    </>
  )
}

export default ExportResearchKeyword
