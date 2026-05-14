import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import moment from "moment";
import { ExportIcon } from "../icons/icons";
import { autoFitColumns, modifyExportIntent } from "../../helper";
import ExportModal from "../export-modal";

const IntentExportCard = ({ showExport, setShowExport, csvdata }) => {
  const [keywordsData, setKeywordsData] = useState([]);
  const [filetype, setFiletype] = useState(null);

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setKeywordsData([]);
  };

  const handleShow = () => setShowExport(true);

  useEffect(() => {
    if (showExport && csvdata) {
      setKeywordsData([]);
      const groupedArray = csvdata && Object.entries(csvdata)?.map(([name, items]) => ({ name, items, }));
      setKeywordsData(groupedArray);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport]);

  const handleChangeFile = (name) => {
    setFiletype(name);
  };

  const downloadExcel = () => {
    try {
      if (!Array.isArray(keywordsData) || keywordsData.length === 0) return;

      const workbook = XLSX.utils.book_new();

      // Loop over each intent (e.g. LocalIntent, NavigationalIntent, etc.)
      keywordsData.forEach((intent) => {
        const sheetData = modifyExportIntent(intent);
        if (!sheetData || sheetData.length === 0) return; // skip empty sheets

        const worksheet = XLSX.utils.json_to_sheet(sheetData);
        autoFitColumns(sheetData, worksheet);

        // Excel sheet names must be ≤31 chars and unique
        const safeSheetName = (
          intent?.name?.replace(/[\\/?*[\]]/g, "_") ||
          `Sheet${workbook.SheetNames.length + 1}`
        ).substring(0, 31);

        XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName);
      });

      // Write and download Excel file
      XLSX.writeFile(workbook, `Intent_${moment(new Date()).format("DD-MM-YYYY")}.xlsx`);

    } catch (err) {
      console.error("Excel export failed:", err);
    } finally {
      // Cleanup after export
      setKeywordsData([]);
      setShowExport(false);
      setFiletype(null);
    }
  };

  // 🧩 Prepare CSV data exactly like Excel export structure
  const csvFlatData = keywordsData?.flatMap((intent) => {
    if (!intent?.items || intent?.items?.length === 0) return [];

    const headerRow = {
      Intent: intent.name.toUpperCase(), // CSV can't have bold, but uppercase helps
      Keyword: "",
      "Avg. Monthly Searches": "",
      "Competition Index": "",
      "Top Of Bid (Low)": "",
      "Top Of Bid (High)": "",
    };

    const dataRows = intent?.items?.map((item) => ({
      Intent: "",
      Keyword: item?.keyword || "",
      "Avg. Monthly Searches": item?.avg_monthly_searches || "-",
      "Competition Index": item?.competition_index || "-",
      "Top Of Bid (Low)": item?.top_of_page_bid_low || "-",
      "Top Of Bid (High)": item?.top_of_page_bid_high || "-",
    }));

    const blankRow = {
      Intent: "",
      Keyword: "",
      "Avg. Monthly Searches": "",
      "Competition Index": "",
      "Top Of Bid (Low)": "",
      "Top Of Bid (High)": "",
    };

    // Return [Header Row, Data Rows..., Blank Separator]
    return [headerRow, ...dataRows, blankRow];
  });


  return (
    <>
      <button type="button" disabled={!csvdata || Object.keys(csvdata).length === 0} className="view-all-btn btn" onClick={handleShow} >
        <ExportIcon /> Export
      </button>
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={csvFlatData?.length > 0 ? csvFlatData : []}
        page_name={'intent'}
      />
    </>
  );
};

export default IntentExportCard;
