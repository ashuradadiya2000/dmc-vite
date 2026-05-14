import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllImagesTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllImagesTableData = ({csvdata}) => {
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
      if (csvdata?.img_broken_error_json) {
        dataList.push({ title: "Broken Image", data: csvdata?.img_broken_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.img_alt_miss_error_json) {
        dataList.push({ title: "Missing Alt text", data: csvdata?.img_alt_miss_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.img_five_xx_error_json) {
        dataList.push({ title: "5xx images", data: csvdata?.img_five_xx_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.img_large_size_war_json) {
        dataList.push({ title: "Large image size", data: csvdata?.img_large_size_war_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.img_alt_long_char_war_json) {
        dataList.push({ title: "Long Alt Text", data: csvdata?.img_alt_long_char_war_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.img_title_miss_war_json) {
        dataList.push({ title: "Missing Image Title", data: csvdata?.img_title_miss_war_json,updated_date: csvdata?.updated_at });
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
      let sheet_data = modifyExportAllImagesTableData(data);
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
    XLSX.writeFile(workbook, 'Images'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'images'}
      />
    </>
  )
}

export default ExportAllImagesTableData
