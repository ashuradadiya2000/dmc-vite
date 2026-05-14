import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllWordTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllWordTableData = ({csvdata}) => {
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
      if (csvdata?.lorem_ipsum_error_json) {
        dataList.push({ title: "Lorem Ipsum Placeholder", data: csvdata?.lorem_ipsum_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.grammar_error_json) {
        dataList.push({ title: "Grammer Issue", data: csvdata?.grammar_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.dup_content_war_json) {
        var finalArr = [];
        for (const item of csvdata?.dup_content_war_json) {
          if (item?.reference && Array.isArray(item?.reference) && item?.reference?.length > 0) {
            for (const sub of item?.reference) {
              var obj2 = {
                "url": item?.url || "-",
                "ref_url": sub?.url || "-",
                "similarity": sub?.similarity || "-",
              };
              finalArr.push(obj2);
            }
          }
        }
        dataList.push({ title: "Duplicate Content", data: finalArr,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.desc_consistency_notice_json) {
        dataList.push({ title: "Description Consistency", data: csvdata?.desc_consistency_notice_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.low_content_notice_json) {
        dataList.push({ title: "Low Content Pages", data: csvdata?.low_content_notice_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.readability_score_notice_json) {
        dataList.push({ title: "Readability Score", data: csvdata?.readability_score_notice_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.title_consistency_notice_json) {
        dataList.push({ title: "Title Consistency", data: csvdata?.title_consistency_notice_json,updated_date: csvdata?.updated_at });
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
      let sheet_data = modifyExportAllWordTableData(data);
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
    XLSX.writeFile(workbook,'content'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'content'}
      />
    </>
  )
}

export default ExportAllWordTableData
