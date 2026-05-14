import React,{useState,useEffect} from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { isArrayValid, modifyExportAllRedirectTableData } from '../../helper';
import ExportModal from '../export-modal';
import { DownloadIcon } from '../icons/icons';

const ExportAllDirectiveTableData = ({csvdata,page_name}) => {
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
      if(table_key_name === 'directive'){
        if (csvdata?.dir_noarchive_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noarchive_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoArchive", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noindex_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noindex_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoIndex", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_nofollow_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_nofollow_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoFollow", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_nosnippet_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_nosnippet_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoSnippet", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noopd_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noopd_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoODP", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noydir_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noydir_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoYDIR", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noimage_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noimage_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoImage", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_notranslate_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_notranslate_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoTranslate", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_miss_error_json) {
          const arrList = isArrayValid(csvdata?.dir_miss_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoTranslate", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_outside_error_json) {
          const arrList = isArrayValid(csvdata?.dir_outside_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Outside", data: arrList,updated_date: csvdata?.updated_at });
        }
      }
      if(table_key_name === 'usability'){
        if (csvdata?.usability_favicon_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_favicon_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Favicon Missing", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.usability_twitter_card_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_twitter_card_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Twitter Card Missing", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.usability_og_tags_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_og_tags_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "OG Tags Missing", data: arrList,updated_date: csvdata?.updated_at });
        }
      }
      if(table_key_name === 'crawlability'){
        dataList.push({ title: "Blocked By Robots.txt", data: [],robots_txt:csvdata?.blocked_by_robots_txt,updated_date: csvdata?.updated_at });
        dataList.push({ title: "Robots.txt file not found", data: [],robots_txt:csvdata?.is_robots_txt,updated_date: csvdata?.updated_at });
        if (csvdata?.url_long_error_json) {
          const arrList = isArrayValid(csvdata?.url_long_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "URL too long", data: arrList,updated_date: csvdata?.updated_at });
        }
        if (csvdata?.noindex_notice_json) {
          const arrList = isArrayValid(csvdata?.noindex_notice_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Blocked by Meta robots", data: arrList,updated_date: csvdata?.updated_at });
        }
      }
      if(table_key_name === 'sitemap'){
        dataList.push({ title: "XML sitemap missing", data: [],robots_txt:csvdata?.is_sitemap,updated_date: csvdata?.updated_at });
        if (csvdata?.orphan_url_notice_json) {
          const arrList = isArrayValid(csvdata?.orphan_url_notice_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Orphan URLs", data: arrList,updated_date: csvdata?.updated_at });
        }
      }
      const processedData = [];
      for (let i = 0; i < dataList?.length; i++) {
        const { title,robots_txt, data,updated_date } = dataList[i];
        if (isArrayValid(data)) {
          const obj = {
            updated_date: updated_date,
            meta_title: title,
            robots_txt:robots_txt ?? '',
            items: data
          };
          processedData.push(obj);
        }
      }
      let data = processedData;
      let sheet_data = modifyExportAllRedirectTableData(data);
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

export default ExportAllDirectiveTableData
