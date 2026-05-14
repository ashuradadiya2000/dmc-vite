import React, { useState, useEffect } from 'react';
import { Button, Modal } from 'react-bootstrap';
import Excel from "../../assets/images/excel-file.png";
import Csv from "../../assets/images/csv_file.png";
import { CSVLink } from "react-csv";
import * as XLSX from 'xlsx';
import moment from 'moment';
import { modifyExportReport, safeAtob } from '../../helper';

const ExportReportKeywordModal = ({ showExport, setShowExport, csvdata, checkedAll, date_column, defaultData, selectkeywords }) => {
  const [keywords, setKeywords] = useState([]);
  const [filetype, setFiletype] = useState(null);
  const handleShow = () => setShowExport(true);
  const project_url = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setKeywords([]);
    if (selectkeywords.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }
  }

  useEffect(() => {
    if (showExport) {
      setKeywords([]);
      let data = csvdata;
      let sheet_data = modifyExportReport(defaultData, date_column);
      let sheet_data_custom = modifyExportReport(data, date_column);
      if (!checkedAll && data?.length > 0) {
        setKeywords(sheet_data_custom)
        return
      } else {
        if (checkedAll && data?.length > 0) {
          setKeywords(sheet_data_custom)
        } else {
          setKeywords(sheet_data)
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport]);

  const handleChangeFile = (name) => {
    setFiletype(name)
  }

  const downloadExcel = () => {
    const list = [];
    const header = ["Keyword", "Search Vol.", "Website SERP Features", "URL"];
    const header1 = ["", "", "", ""];

    if (date_column && date_column.date_column) {
      Object.keys(date_column.date_column).map((ele) => {
        header.push(moment(date_column.date_column[ele]).format('DD MMM'));
        header.push('');
        header1.push('Organic Ranking');
        header1.push('Map Ranking');
      });
    }

    list.push(header);
    list.push(header1);

    keywords?.map((item) => {
      const temparr = [];

      temparr.push(item['Keyword']);
      temparr.push(item['Search Vol.']);
      temparr.push(item['Website SERP Features']);
      temparr.push(item['URL']);

      // Process date columns and rankings
      Object.values(date_column.date_column)?.map((value, i) => {
        const key = moment(date_column?.date_column[`day_${i + 1}`]).format('DD MMM');
        const key1 = moment(date_column?.date_column[`day_${i + 1}`]).format('DD MMM') + 'ranking';
        const ranking = item[key] == 0 ? '-' : item[key];
        const gmr = item[key1] == 0 ? '' : item[key1];

        // Push rankings into the row
        if (ranking === '' && gmr === '') {
          temparr.push(' - ');
          temparr.push(' - ');
        } else {
          temparr.push(ranking);
          temparr.push(gmr);
        }
      });

      // Push the row into the list
      list.push(temparr);
    });
    const worksheet = XLSX.utils.aoa_to_sheet(list);
    const workbook = XLSX.utils.book_new();
    if (!worksheet["!merges"]) {
      worksheet["!merges"] = [];
      const merge = [
        {
          s: { r: 0, c: 4 },
          e: { r: 0, c: 5 }
        },
      ]
      Object.keys(date_column.date_column).map((_, i) => {
        var index = i + 1
        merge.push(
          {
            s: { r: 0, c: 4 + index + index },
            e: { r: 0, c: 5 + index + index }
          },
        )
      })
      worksheet['!merges'] = merge;
    }
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, project_url + '_' + moment(new Date()).format("DD-MM-YYYY") + ".xlsx");

    setKeywords([]);
    setFiletype(null);
    setShowExport(false);

    if (selectkeywords.length > 0) {
      document.querySelector('.selection-cell-header').click();
      document.querySelector('.selection-input-4').click();
    }

  };

  const getCsvList = () => {
    const list = []
    const header = ["Keyword", "Search Vol.", "Website SERP Features", "URL"]
    const header1 = ["", "", "", ""]

    if (date_column && date_column.date_column) {
      Object.keys(date_column.date_column).map((ele) => {
        header.push(moment(date_column.date_column[ele]).format('DD MMM'))
        header.push('')
        header1.push('Organic Ranking')
        header1.push('Map Ranking')
      })
    }
    list.push(header)
    list.push(header1)
    var temparr = []
    keywords?.map((item) => {
      temparr.push(item['Keyword'])
      temparr.push(item['Search Vol.'])
      temparr.push(item['Website SERP Features']);
      temparr.push(item['URL'])
      Object.values(date_column.date_column)?.map((value, i) => {
        let key = moment(date_column?.date_column[`day_${i + 1}`]).format('DD MMM');
        let key1 = moment(date_column?.date_column[`day_${i + 1}`]).format('DD MMM') + 'ranking';
        let ranking = item[key] == 0 ? '-' : item[key];
        let gmr = item[key1] == 0 ? '' : item[key1];
        if (ranking == '' && gmr == '') {
          temparr.push[key] = ' - ';
          temparr.push[key1] = ' - ';
        } else {
          temparr.push(ranking)
          temparr.push(gmr)
        }
      })
      list.push(temparr)
      temparr = []
    })
    return list
  }
  return (
    <>
      <li className="dropdown-item" disabled={!defaultData?.length} onClick={handleShow}>
        <i className="ri-download-line align-middle me-2"></i>Export Excel</li>
      <Modal show={showExport} onHide={handleClose} className='export-modal' centered>
        <Modal.Header closeButton className='ghead'>
          <h5 className='modal-title'>Export data</h5>
        </Modal.Header>
        <Modal.Body>
          <p>Choose the table and format you want to export data in!</p>
          <p>Format:</p>
          <div className='file-block'>
            <div className={filetype === 'excel' ? 'file-card active' : 'file-card'} onClick={() => handleChangeFile("excel")}>
              <img src={Excel} alt="Excel (xlsx)" /> Excel (.xlsx)
            </div>
            <div className={filetype === 'csv' ? 'file-card active' : 'file-card'} onClick={() => handleChangeFile("csv")}>
              <img src={Csv} alt="CSV (.csv)" /> CSV (.csv)
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button className='btn btn-secondary btn-sm' onClick={handleClose}>Cancel</Button>
          {filetype === 'csv' && <CSVLink filename={project_url + '_' + moment(new Date()).format("DD-MM-YYYY")} data={getCsvList()} onClick={handleClose}>
            <Button className='btn-sm'>Export</Button>
          </CSVLink>}
          {filetype === 'excel' &&
            <Button className='btn-sm' onClick={downloadExcel}>Export</Button>
          }
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ExportReportKeywordModal
