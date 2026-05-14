import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportWebsiteSecurityTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportWebsiteSecurityTableData = ({csvdata,page_name}) => {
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
      if (csvdata?.ssl_cert_expires) {
        dataList.push({ title: "SSL Certificate Expires", data: moment(csvdata?.ssl_cert_expires).format("DD MMM YYYY (hh:mm)"),updated_date: csvdata?.updated_at });
      }
      dataList.push({ title: "SSL Validation", data: csvdata?.ssl_validation,updated_date: csvdata?.updated_at });
      if (csvdata?.ssl_cert_issuer) {
        dataList.push({ title: "SSL Certificate issuer", data: csvdata?.ssl_cert_issuer,updated_date: csvdata?.updated_at });
      }
      let data = dataList;
      let sheet_data = modifyExportWebsiteSecurityTableData(data);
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

export default ExportWebsiteSecurityTableData
