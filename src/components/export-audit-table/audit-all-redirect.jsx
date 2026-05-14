import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllDirectiveTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllRedirectTableData = ({csvdata,page_name}) => {
  const [auditList, setAuditList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const table_key_name = localStorage.getItem('table_key_name');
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
      if(table_key_name === 'redirect'){
        if (csvdata?.redirect_chain_error_json) {
          var finalArr = [];
          for (const item of csvdata?.redirect_chain_error_json) {
            if (item?.redirect_urls && Array.isArray(item?.redirect_urls) && item?.redirect_urls?.length > 0) {
              for (const sub of item?.redirect_urls) {
                var obj2 = {
                  url: item?.url || "-",
                  ref_url: sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "Redirect Chain", data: finalArr,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.redirect_loop_error_json) {
          var finalArr = [];
          for (const item of csvdata?.redirect_loop_error_json) {
            if (item?.redirect_urls && Array.isArray(item?.redirect_urls) && item?.redirect_urls?.length > 0) {
              for (const sub of item?.redirect_urls) {
                var obj2 = {
                  url: item?.url || "-",
                  ref_url: sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "Redirect Loop", data: finalArr,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.redirect_for_five_xx_error_json) {
          dataList.push({ title: "Redirect to 4xx and 5xx", data: csvdata?.redirect_for_five_xx_error_json,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.meta_refresh_redirect_error_json) {
          dataList.push({ title: "Meta refresh redirect", data: csvdata?.meta_refresh_redirect_error_json,updated_date: csvdata?.updated_at });
        }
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
      let sheet_data = modifyExportAllDirectiveTableData(data);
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

export default ExportAllRedirectTableData
