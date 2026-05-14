import React,{useState,useEffect} from 'react';
import { Button,Modal } from 'react-bootstrap';
import Excel from "../../assets/images/excel-file.png";
import Csv from "../../assets/images/csv_file.png";
import { CSVLink } from "react-csv";
import * as XLSX from 'xlsx';
import moment from 'moment';
import {modifyExportSeoImage } from '../../helper';
import { DownloadIcon } from '../icons/icons';

const ExportSeoImage = ({csvdata, checkedAll, defaultData,selectImage}) => {
  const [images, setImages] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setImages([]);
    if (selectImage?.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }
  }
  const handleShow = () => setShowExport(true);
  
  useEffect(() => {
    if(showExport){
      setImages([])
      let data = csvdata;
      let sheet_data = modifyExportSeoImage(defaultData);
      let sheet_data_custom = modifyExportSeoImage(data);
      if(!checkedAll && data?.length > 0){
        setImages(sheet_data_custom)
        return
      }else{
        setImages(sheet_data)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata,showExport])

  const handleChangeFile = (name) =>{
    setFiletype(name)
  }
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(images);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, 'images_'+moment(new Date()).format("DD-MM-YYYY")+".xlsx");
    setImages([]);
    setShowExport(false);
    setFiletype(null);
    if (selectImage?.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }
  };
  return (
    <>
      <button type="button" disabled={!defaultData?.length} className="btn btn-primary btn-sm ms-auto" onClick={handleShow}>
      <i className="align-middle me-2"><DownloadIcon fillColor="#ffffff"/></i>Export</button>
      <Modal backdropClassName="backdrop-overly" show={showExport} onHide={handleClose} className='export-modal' centered>
          <Modal.Header closeButton className='ghead'>
            <h5 className='modal-title'>Export data</h5>
          </Modal.Header>
          <Modal.Body>
            <p>Choose the table and format you want to export data in!</p>
            <p>Format:</p>
            <div className='file-block'>
              <div className={filetype == 'excel'? 'file-card active' : 'file-card'} onClick={()=>handleChangeFile("excel")}>
                <img src={Excel} alt="Excel (xlsx)"/> Excel (.xlsx)
              </div>
              <div className={filetype == 'csv'? 'file-card active' : 'file-card'} onClick={()=>handleChangeFile("csv")}>
                <img src={Csv} alt="CSV (.csv)"/> CSV (.csv)
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button className='btn-secondary btn-sm' onClick={handleClose}>Cancel</Button>
            {filetype == 'csv' && <CSVLink filename={'images_'+moment(new Date()).format("DD-MM-YYYY")} data={images} onClick={handleClose}>
              <Button className='btn btn-primary btn-sm'>Export</Button>
            </CSVLink>}
            {filetype == 'excel' && 
              <Button className='btn btn-primary btn-sm' onClick={downloadExcel}>Export</Button>
            }
          </Modal.Footer>
      </Modal>
    </>
  )
}

export default ExportSeoImage
