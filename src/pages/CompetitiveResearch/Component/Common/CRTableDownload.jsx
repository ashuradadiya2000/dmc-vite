import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import moment from "moment";
import { modifyExportRankingDashboard } from "../../../../helper";
import ExportModal from "../../../../components/export-modal";

const CRTableDownload = ({
  csvdata,
  page_name = "DashboardData",
  exportFunction = modifyExportRankingDashboard,
}) => {
  const [dataList, setDataList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setDataList([]);
  };
  const handleShow = () => setShowExport(true);

  useEffect(() => {
    if (showExport) {
      setDataList([]);
      let data = csvdata;
      let sheet_data = exportFunction(data);
      if (data?.length > 0) {
        setDataList(sheet_data);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [csvdata, showExport]);

  const handleChangeFile = (name) => {
    setFiletype(name);
  };
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(dataList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(
      workbook,
      page_name + "_" + moment(new Date()).format("DD-MM-YYYY") + ".xlsx"
    );
    setDataList([]);
    localStorage.removeItem("table_key");
    setShowExport(false);
    setFiletype(null);
  };
  return (
    <>
      <button
        className="primary-gray-btn-outline rounded-lg-important"
        onClick={handleShow}
        disabled={csvdata?.length === 0}
      >
        <i className="ri-download-cloud-2-line"></i>
        Export
      </button>

      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={dataList}
        page_name={page_name}
      />
    </>
  );
};

export default CRTableDownload;
