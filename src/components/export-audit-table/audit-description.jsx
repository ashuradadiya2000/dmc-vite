import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportDescriptionTableData = ({csvdata}) => {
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
      if (csvdata?.desc_miss_error_json) {
        const arrList = isArrayValid(csvdata?.desc_miss_error_json)?.map(item => ({
          url:item,
        }));
        dataList.push({ title: "Missing Meta Description", data: arrList,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.desc_dup_error_json) {
        dataList.push({ title: "Duplicate Meta Description", data: csvdata?.desc_dup_error_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.desc_below_seventy_char_war_json) {
        dataList.push({ title: "Meta Description Over 70 Characters", data: csvdata?.desc_below_seventy_char_war_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.desc_over_one_fifty_five_char_war_json) {
        dataList.push({ title: "Meta Description Below 155 Characters", data: csvdata?.desc_over_one_fifty_five_char_war_json,updated_date: csvdata?.updated_at });
      }
      if (csvdata?.irrelevant_desc_sug_json) {
        dataList.push({ title: "Irrelevant Desc", data: csvdata?.irrelevant_desc_sug_json,updated_date: csvdata?.updated_at });
      }
      const processedData = [];
      for (let i = 0; i < dataList?.length; i++) {
        const { title, data,updated_date } = dataList[i];
        if (isArrayValid(data)) {
          const obj = {
            updated_date: updated_date,
            meta_title: title,
            description:true,
            items: data
          };
          processedData.push(obj);
        }
      }
      let data = processedData;
      let sheet_data = modifyExportAllTableData(data);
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
    XLSX.writeFile(workbook, 'Description'+'_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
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
        page_name={'description'}
      />
    </>
  )
}

export default ExportDescriptionTableData
