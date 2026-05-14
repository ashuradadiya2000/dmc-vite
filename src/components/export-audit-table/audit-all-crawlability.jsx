import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllCrawlabilityTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllCrawlabilityTableData = ({csvdata,page_name}) => {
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
      dataList.push({ title: "Robots.txt file not found", data: [],count_key:csvdata?.is_robots_txt,updated_date: csvdata?.updated_at });
      if (csvdata?.url_long_error_json) {
        dataList.push({ title: "URL too long", data: csvdata?.url_long_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.blocked_by_robots_txt) {
        const arrList = isArrayValid(csvdata?.blocked_by_robots_txt)?.map(item => ({
          url:item,
        }));
        dataList.push({ title: "Blocked By Robots.txt", data: arrList,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.noindex_notice_json) {
        const arrList = isArrayValid(csvdata?.noindex_notice_json)?.map(item => ({
          url:item,
        }));
        dataList.push({ title: "Blocked by Meta robots", data: arrList,updated_date: csvdata?.updated_at });
      }
      const processedData = [];
      for (let i = 0; i < dataList?.length; i++) {
        const { title,count_key, data,updated_date } = dataList[i];
        if (isArrayValid(data)) {
          const obj = {
            updated_date: updated_date,
            count_key:count_key,
            meta_title: title,
            items: data
          };
          processedData.push(obj);
        }
      }
      let data = processedData;
      let sheet_data = modifyExportAllCrawlabilityTableData(data);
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
    XLSX.writeFile(workbook, page_name+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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

export default ExportAllCrawlabilityTableData
