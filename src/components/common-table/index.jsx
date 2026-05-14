import { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { DownloadIcon } from '../icons/icons';
import ExportModal from '../export-modal';
import { modifyExportDefultTable } from '../../helper';
import { useSelector } from 'react-redux';
import usePermission from '../../helper/usePermission';

const ExportTableData = ({ showExport, setShowExport, csvdata, page_name }) => {
  const [keywords, setKeywords] = useState([]);
  const [filetype, setFiletype] = useState(null);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setKeywords([]);
  }
  const handleShow = () => setShowExport(true);
  useEffect(() => {
    if (showExport) {
      setKeywords([])
      let data = csvdata;
      let sheet_data_custom = modifyExportDefultTable(data, page_name);
      setKeywords(sheet_data_custom)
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
    XLSX.writeFile(workbook, page_name + '_' + moment(new Date()).format("DD-MM-YYYY") + ".xlsx");
    setKeywords([]);
    setShowExport(false);
    setFiletype(null);
  };
  return (
    <>
      {page_name === 'inquiry' ?
        <button className='btn btn-primary btn-sm dashboard-export-btn ms-auto' onClick={handleShow} disabled={csvdata?.length == 0 || !hasPermissions(['inquiry'])}>
          <DownloadIcon fillColor="#ffffff" />
        </button> :
        <button className='audit-export-btn' onClick={handleShow} disabled={csvdata?.length == 0}>
          <DownloadIcon fillColor='#2d023d' />
        </button>
      }
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={keywords}
        page_name={page_name}
      />
    </>
  )
}

export default ExportTableData
