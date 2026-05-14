import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { DownloadIcon } from '../icons/icons';
import ExportModal from '../export-modal';
import { modifyExportBacklinkDisavow } from '../../helper';

const ExportDisavowData = ({ showExport, setShowExport, csvdata, page_name, txtFile }) => {
  const [linkItem, setLinkItem] = useState([]);
  const [filetype, setFiletype] = useState(null);

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setLinkItem([]);
  }
  const handleShow = () => setShowExport(true);
  useEffect(() => {
    if (showExport) {
      setLinkItem([]);
      localStorage.setItem('data_disavow', true);
      let data = csvdata;
      let sheet_data_custom = modifyExportBacklinkDisavow(data, page_name, filetype);
      setLinkItem(sheet_data_custom)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showExport, filetype])

  const handleChangeFile = (name) => {
    setFiletype(name)
  }
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(linkItem);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, page_name + '_' + moment(new Date()).format("DD-MM-YYYY") + ".xlsx");
    setLinkItem([]);
    setShowExport(false);
    setFiletype(null);
  };

  const handleTxtDownload = () => {
    const urls = linkItem?.map(item => item["Link Page"])?.join("\n");
    const blob = new Blob([urls], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = page_name + '_' + moment(new Date()).format("DD-MM-YYYY") + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setLinkItem([]);
    setShowExport(false);
    setFiletype(null);
  };
  return (
    <>
      <button className='audit-export-btn' onClick={handleShow} disabled={csvdata?.length == 0}>
        <DownloadIcon fillColor='#000000' />
      </button>
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        handleTxtDownload={handleTxtDownload}
        dataList={linkItem}
        page_name={page_name}
        txtFile={txtFile}
      />
    </>
  )
}

export default ExportDisavowData
