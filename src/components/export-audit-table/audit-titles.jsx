import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportTitlesTableData = ({ csvdata }) => {
  const [auditList, setAuditList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setAuditList([]);
  }

  const handleShow = () => setShowExport(true);
  useEffect(() => {
    if (showExport) {
      setAuditList([]);
      const dataList = [];
      if (csvdata?.title_miss_error_json) {
        const arrList = isArrayValid(csvdata?.title_miss_error_json)?.map(item => ({
          url: item,
        }));
        dataList.push({ title: "Missing Meta Title", data: arrList, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_dup_error_json) {
        dataList.push({ title: "Duplicate Meta Title", data: csvdata?.title_dup_error_json, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_over_sixty_char_war_json) {
        dataList.push({ title: "Meta Title Over 60 Characters", data: csvdata?.title_over_sixty_char_war_json, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_same_h1_war_json) {
        dataList.push({ title: "Meta Title Below 30 Characters", data: csvdata?.title_same_h1_war_json, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_below_thirty_char_war_json) {
        dataList.push({ title: "Meta Title Same As H1", data: csvdata?.title_below_thirty_char_war_json, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.irrelevant_title_sug_json) {
        dataList.push({ title: "Irrelevant title", data: csvdata?.irrelevant_title_sug_json, updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_pass_json) {
        dataList.push({ title: "Passed", data: csvdata?.title_pass_json, updated_date: csvdata?.updated_at });
      }
      const processedData = [];
      for (let i = 0; i < dataList?.length; i++) {
        const { title, data, updated_date } = dataList[i];
        if (isArrayValid(data)) {
          const obj = {
            updated_date: updated_date,
            meta_title: title,
            items: data
          };
          processedData.push(obj);
        }
      }
      let data = processedData;
      let sheet_data = modifyExportAllTableData(data);
      if (data?.length > 0) {
        setAuditList(sheet_data)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport])

  const handleChangeFile = (name) => {
    setFiletype(name)
  }
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(auditList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, 'Title' + '_' + moment(new Date()).format("DD-MM-YYYY") + ".xlsx");
    setAuditList([]);
    localStorage.removeItem("table_key");
    setShowExport(false);
    setFiletype(null);
  };

  return (
    <>
      <div className='audit-export-btn' onClick={handleShow}>
        <DownloadIcon fillColor='#ffffff' />
      </div>
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={auditList}
        page_name={'title'}
      />
    </>
  )
}

export default ExportTitlesTableData
