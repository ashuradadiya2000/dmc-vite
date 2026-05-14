import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllStatusCodeTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllStatusCodeTableData = ({csvdata}) => {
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
      if (csvdata?.status_two_xx_pass_json) {
        var finalArr = [];
        for (const item of csvdata?.status_two_xx_pass_json) {
          if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
            for (const sub of item?.ref_pages) {
              var obj2 = {
                "url": item?.url || "-",
                "status_code": item?.status_code || "-",
                "ref_url": sub || "-",
              };
              finalArr.push(obj2);
            }
          }
        }
        dataList.push({ title: "2xx", data: finalArr,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.status_three_xx_war_json) {
        var finalArr = [];
        for (const item of csvdata?.status_three_xx_war_json) {
          if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
            for (const sub of item?.ref_pages) {
              var obj2 = {
                "url": item?.url || "-",
                "status_code": item?.status_code || "-",
                "ref_url": sub || "-",
              };
              finalArr.push(obj2);
            }
          }
        }
        dataList.push({ title: "3xx", data: finalArr,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.status_fore_xx_error_json) {
        var finalArr = [];
        for (const item of csvdata?.status_fore_xx_error_json) {
          if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
            for (const sub of item?.ref_pages) {
              var obj2 = {
                "url": item?.url || "-",
                "status_code": item?.status_code || "-",
                "ref_url": sub || "-",
              };
              finalArr.push(obj2);
            }
          }
        }
        dataList.push({ title: "4xx", data: finalArr,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.status_five_xx_error_json) {
        var finalArr = [];
        for (const item of csvdata?.status_five_xx_error_json) {
          if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
            for (const sub of item?.ref_pages) {
              var obj2 = {
                "url": item?.url || "-",
                "status_code": item?.status_code || "-",
                "ref_url": sub || "-",
              };
              finalArr.push(obj2);
            }
          }
        }
        dataList.push({ title: "5xx", data: finalArr,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.canonical_fore_xx_error_json) {
        const arrList = isArrayValid(csvdata?.canonical_fore_xx_error_json)?.map(item => ({
          url: item,
        }));
        dataList.push({ title: "Canonical 4xx", data: arrList,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.canonical_five_xx_error_json) {
        const arrList = isArrayValid(csvdata?.canonical_five_xx_error_json)?.map(item => ({
          url: item,
        }));
        dataList.push({ title: "Canonical 5xx", data: arrList,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.canonical_miss_error_json) {
        const arrList = isArrayValid(csvdata?.canonical_miss_error_json)?.map(item => ({
          url: item,
        }));
        dataList.push({ title: "Canonical Missing", data: arrList,updated_date: csvdata?.updated_at });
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
      let sheet_data = modifyExportAllStatusCodeTableData(data);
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
    XLSX.writeFile(workbook,'status_code'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'status_code'}
      />
    </>
  )
}

export default ExportAllStatusCodeTableData
