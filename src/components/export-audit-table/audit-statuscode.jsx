import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { modifyExportAuditTableData } from '../../helper';
import { DownloadIcon } from '../icons/icons';
import ExportModal from '../export-modal';

const ExportAuditStatusCodeData = ({csvdata,date}) => {
  const [auditList, setAuditList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setAuditList([]);
  }
  const handleShow = () => setShowExport(true);
  const project_name = atob(localStorage.getItem('project_name'));
  const table_key = localStorage.getItem('table_key');
  const sheet_name = project_name?.replace(/^(?:https?:\/\/)?/i, '') +'_'+ table_key;
  
  useEffect(() => {
    if(showExport){
      setAuditList([])
      var finalArr = [];
      for (const item of csvdata) {
        if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
          for (const sub of item?.ref_pages) {
            var obj2 = {
              url: item?.url || "-",
              status_code: item?.status_code || "-",
              ref_url: sub || "-",
              updated_date: date,
            };
            finalArr.push(obj2);
          }
        }
      }
      let data = finalArr;
      let sheet_data = modifyExportAuditTableData(data);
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
    XLSX.writeFile(workbook, sheet_name+'_tag'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
    setAuditList([]);
    localStorage.removeItem("table_key");
    setShowExport(false);
    setFiletype(null);
  };
  return (
    <>
      <div className='audit-export-btn' onClick={handleShow}>
        <DownloadIcon fillColor='#000000' />
      </div>
      <ExportModal 
        hideUp ={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={auditList}
        page_name={sheet_name}
      />
    </>
  )
}

export default ExportAuditStatusCodeData
