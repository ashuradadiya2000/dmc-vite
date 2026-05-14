import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllInternalTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllInternalTableData = ({csvdata}) => {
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
      if (csvdata?.broken_int_link_error_json) {
        dataList.push({ title: "Broken internal links", data: csvdata?.broken_int_link_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.int_link_only_one_sug_json) {
        dataList.push({ title: "Pages with only one internal link", data: csvdata?.int_link_only_one_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.int_link_no_text_sug_json) {
        dataList.push({ title: "Links with no anchor text", data: csvdata?.int_link_no_text_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.int_link_non_desc_text_sug_json) {
        const arrList = isArrayValid(csvdata?.int_link_non_desc_text_sug_json)?.map(item => ({
          text:item?.intNonDesText,
          ...item
        }));
        dataList.push({ title: "Links with non-descriptive anchor text", data: arrList,updated_date: csvdata?.updated_at});
      }
      if (csvdata?.int_link_outgoing_sug_json) {
        dataList.push({ title: "Nofollow attributes in outgoing internal links", data: csvdata?.int_link_outgoing_sug_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.int_link_no_inbound_notice_json) {
        const arrList = isArrayValid(csvdata?.int_link_no_inbound_notice_json)?.map(item => ({
          url: item,
        }));
        dataList.push({ title: "No Inbound Links", data: arrList,updated_date: csvdata?.updated_at });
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
      let sheet_data = modifyExportAllInternalTableData(data);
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
    XLSX.writeFile(workbook, 'Internal_links'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'internal_links'}
      />
    </>
  )
}

export default ExportAllInternalTableData
