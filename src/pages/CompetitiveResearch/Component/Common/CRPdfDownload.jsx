import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import moment from "moment";
import { modifyExportRankingDashboard } from "../../../../helper";
import { FaDownload } from "react-icons/fa6";
import CrExportModal from "./export-modal";
import { postCompetitiverReportData } from "../../../../services/competitive-research";
import { toast } from "react-toastify";

const CRPdfDownload = ({
  csvdata,
  page_name = "DashboardData",
  exportFunction = modifyExportRankingDashboard,
  searchLoading,
  activeTab,
  searchData,
  backlinkDataLoading,
  showPricingSection,
}) => {
  // console.log({csvdata});
  // console.log({exportFunction});
  const [dataList, setDataList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const [reportDownloading, setReportDownloading] = useState(false);

  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setDataList([]);
  };
  const handleShow = () => setShowExport(true);
  const handleDownload = async () => {
    setReportDownloading(true);
    try {
      const response = await postCompetitiverReportData(
        {
          tab: activeTab,
          address: searchData?.url,
          location_code: searchData?.country?.id,
        }
        // "namecheap.com",
        // searchData?.url,
        // searchData?.country?.id
      );

      // if (!response.ok) {
      //   throw new Error("Failed to download PDF");
      // }
      // ✅ parse filename from Content-Disposition
      const rawUrl = searchData?.url || "domain.com";
      const cleanDomain = rawUrl
        .replace(/^https?:\/\//, "") // remove http/https
        .replace(/\/.*$/, ""); // remove any path after domain

      const tab = activeTab; // or dynamic tab if available
      const today = new Date();
      const formattedDate = today
        .toLocaleDateString("en-GB") // DD/MM/YYYY
        .split("/")
        .join("-"); // DD-MM-YYYY

      const filename = `${cleanDomain}-${tab}-report-${formattedDate}.pdf`;

      // ---- Create blob & download ----
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
      handleShow(false);
    } catch (error) {
      console.error("Download error:", error);
      //   errorToast("Something went wrong");
      // if (error.response?.status === 500) {
      //   errorToast(
      //     "Server error: " +
      //       (error.response?.data?.message || "Something went wrong")
      //   );
      // } else if (error.response?.data?.message) {
      //   errorToast(error.response.data.message);
      // } else {
      //   errorToast("Failed to download PDF. Please try again.");
      // }
      toast.error("No report data found");
    } finally {
      setReportDownloading(false);
      handleShow(false);
      setShowExport(false);
    }
  };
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
  const handleTabSelect = (selectedKey) => {
    // scroll to the section
    const section = document.getElementById("cr-pricing-section-plans");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  return (
    <>
      {activeTab === "overview" || activeTab === "adsCopies" ? (
        <button
          className="btn btn-primary gap-2"
          type="button"
          onClick={showPricingSection ? handleTabSelect : handleDownload}
          disabled={searchLoading || reportDownloading || backlinkDataLoading || activeTab === "trafficDistributionByCountry"}
        >
          <FaDownload />
          <span>{reportDownloading ? "Downloading..." : "Download PDF"}</span>
        </button>
      ) : (
        <button
          className="btn btn-primary gap-2"
          type="button"
          onClick={showPricingSection ? handleTabSelect : handleShow}
          disabled={
            csvdata?.length === 0 ||
            searchLoading ||
            reportDownloading ||
            backlinkDataLoading ||
            activeTab === "trafficDistributionByCountry"
          }
        >
          <FaDownload />
          <span>{reportDownloading ? "Downloading..." : "Download"}</span>
        </button>
      )}

      <CrExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={dataList}
        page_name={page_name}
        auditPdfDownload={handleDownload}
        reportDownloading={reportDownloading}
      />
    </>
  );
};

export default CRPdfDownload;
