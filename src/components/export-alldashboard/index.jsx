import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const CommonExportData = ({ csvdata, modifier, pageName, modifier_name }) => {
  const [dataList, setDataList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setDataList([]);
  };

  const handleShow = () => setShowExport(true);

  useEffect(() => {
    if (showExport && csvdata?.length > 0) {
      const sheet_data = modifier ? modifier_name ? modifier(csvdata, modifier_name) : modifier(csvdata) : csvdata;
      setDataList(sheet_data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport]);

  const handleChangeFile = (name) => setFiletype(name);

  const downloadExcel = () => {
    if (!dataList?.length) return;

    const worksheet = XLSX.utils.json_to_sheet(dataList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(
      workbook,
      `${pageName}_${moment().format("DD-MM-YYYY")}.xlsx`
    );

    // Reset state after download
    setDataList([]);
    localStorage.removeItem("table_key");
    setShowExport(false);
    setFiletype(null);
  };

  return (
    <>
      <button
        className="btn btn-primary btn-sm dashboard-export-btn"
        onClick={handleShow}
        aria-label={`Export ${pageName} data`}
        disabled={!csvdata?.length}
      >
        <DownloadIcon fillColor="#ffffff" />
      </button>

      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={dataList}
        page_name={pageName}
      />
    </>
  );
};

export default CommonExportData;
