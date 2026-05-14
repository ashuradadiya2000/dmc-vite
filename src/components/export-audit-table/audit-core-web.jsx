import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAuditTableData } from '../../helper';
import { DownloadIcon } from '../icons/icons';
import ExportModal from '../export-modal';

const ExportAuditCoreWebData = ({csvdata,date}) => {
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
      const arrList = isArrayValid(csvdata)?.map(item => ({
        key_count: item?.cumulative_layout_shift || item?.first_input_delay || item?.largest_contentful_paint || item?.time_to_first_byte,
        updated_date: date,
        ...item
      }));
      let data = arrList;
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

export default ExportAuditCoreWebData
