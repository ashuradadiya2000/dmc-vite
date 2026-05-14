import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllCoreWebTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllCoreWebTableData = ({csvdata,page_name}) => {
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
    if(showExport){
      setAuditList([]);
      const dataList = [];
      if (csvdata?.lcp_done_json || csvdata?.lcp_sug_json || csvdata?.lcp_error_json) {
        dataList.push({ title: "Largest Contentful Paint (LCP)", data: [],updated_date: csvdata?.updated_at });
      }
      if (csvdata?.lcp_done_json) {
        dataList.push({ title: "(Good) All good", data: csvdata?.lcp_done_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.lcp_sug_json) {
        dataList.push({ title: "Need Improvement", data: csvdata?.lcp_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.lcp_error_json) {
        dataList.push({ title: "Poor", data: csvdata?.lcp_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.cls_done_json || csvdata?.cls_sug_json || csvdata?.cls_error_json) {
        dataList.push({ title: "Largest Contentful Paint (LCP)", data: [],updated_date: csvdata?.updated_at });
      }
      if (csvdata?.cls_done_json) {
        dataList.push({ title: "Good", data: csvdata?.cls_done_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.cls_sug_json) {
        dataList.push({ title: "Need Improvement", data: csvdata?.cls_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.cls_error_json) {
        dataList.push({ title: "Poor", data: csvdata?.cls_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.fid_done_json || csvdata?.fid_sug_json || csvdata?.fid_error_json) {
        dataList.push({ title: "Largest Contentful Paint (LCP)", data: [],updated_date: csvdata?.updated_at });
      }
      if (csvdata?.fid_done_json) {
        dataList.push({ title: "Good", data: csvdata?.fid_done_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.fid_sug_json) {
        dataList.push({ title: "Need Improvement", data: csvdata?.fid_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.fid_error_json) {
        dataList.push({ title: "Poor", data: csvdata?.fid_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ttfb_done_json || csvdata?.ttfb_sug_json || csvdata?.ttfb_error_json) {
        dataList.push({ title: "Largest Contentful Paint (LCP)", data: [],updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ttfb_done_json) {
        dataList.push({ title: "Good", data: csvdata?.ttfb_done_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ttfb_sug_json) {
        dataList.push({ title: "Need Improvement", data: csvdata?.ttfb_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ttfb_error_json) {
        dataList.push({ title: "Poor", data: csvdata?.ttfb_error_json,updated_date: csvdata?.updated_at });
      }
      const processedData = [];
      for (let i = 0; i < dataList?.length; i++) {
        const { title, data,updated_date } = dataList[i];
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
      let sheet_data = modifyExportAllCoreWebTableData(data);
      if(data?.length > 0){
        setAuditList(sheet_data)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata,showExport])

  const handleChangeFile = (name) =>{
    setFiletype(name)
  }
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(auditList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook,page_name+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        hideUp ={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={auditList}
        page_name={page_name}
      />
    </>
  )
}

export default ExportAllCoreWebTableData
