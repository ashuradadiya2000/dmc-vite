import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllExternalTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllExternalTableData = ({csvdata}) => {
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
      if (csvdata?.broken_ext_link_error_count) {
        dataList.push({ title: "Broken external links", data: csvdata?.broken_ext_link_error_count,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ext_link_miss_text_war_json) {
        dataList.push({ title: "External links missing anchor", data: csvdata?.ext_link_miss_text_war_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.ext_link_nofollow_sug_json) {
        dataList.push({ title: "Nofollow external link", data: csvdata?.ext_link_nofollow_sug_json,updated_date: csvdata?.updated_at });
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
      let sheet_data = modifyExportAllExternalTableData(data);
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
    XLSX.writeFile(workbook,'External_links'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'external_links'}
      />
    </>
  )
}

export default ExportAllExternalTableData
