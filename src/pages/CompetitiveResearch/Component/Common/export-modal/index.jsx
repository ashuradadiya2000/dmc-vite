import { Button, Modal } from "react-bootstrap";
import { CSVLink } from "react-csv";
import Excel from "../../../../../assets/images/excel-file.png";
import Csv from "../../../../../assets/images/csv_file.png";
import Pdf from "../../../../../assets/images/pdf-file.png";
import Txt from "../../../../../assets/images/txt_file.png";
import moment from "moment";
import { useParams } from "react-router-dom";

const CrExportModal = ({
  hideUp,
  modal_show,
  handleChangeFile,
  filetype,
  downloadExcel,
  dataList,
  page_name,
  handleTxtDownload,
  auditPdfDownload,
  txtFile,
  reportDownloading,
}) => {
  const data_disavow = localStorage.getItem("data_disavow");
  let { id } = useParams();
  return (
    <>
      <Modal
        show={modal_show}
        onHide={hideUp}
        className="export-modal"
        centered
      >
        <Modal.Header closeButton className="ghead">
          <h5 className="modal-title">Export data</h5>
        </Modal.Header>
        <Modal.Body>
          <p>Choose the format you want to export data in!</p>
          <p>Format:</p>
          <div className="file-block">
            {/* {data_disavow ?
              :
            } */}
            {/* page_name !== 'audit_all' && window.location.pathname !== `/project/${id}/seo-audit` */}
            {txtFile ? (
              <div
                className={filetype == "txt" ? "file-card active" : "file-card"}
                onClick={() => handleChangeFile("txt")}
              >
                <img src={Txt} alt="txt" /> Txt (.txt)
              </div>
            ) : (
              ""
            )}
            <div
              className={filetype == "excel" ? "file-card active" : "file-card"}
              onClick={() => handleChangeFile("excel")}
            >
              <img src={Excel} alt="Excel (xlsx)" /> Excel (.xlsx)
            </div>
            <div
              className={filetype == "csv" ? "file-card active" : "file-card"}
              onClick={() => handleChangeFile("csv")}
            >
              <img src={Csv} alt="CSV (.csv)" /> CSV (.csv)
            </div>
            <div
              className={filetype == "pdf" ? "file-card active" : "file-card"}
              onClick={() => handleChangeFile("pdf")}
            >
              <img src={Pdf} alt="pdf" /> Pdf (.pdf)
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button className="btn-secondary btn-sm" onClick={hideUp}>
            Cancel
          </Button>
          {filetype == "csv" && (
            <CSVLink
              filename={
                page_name +
                "_" +
                moment(new Date()).format("DD-MM-YYYY") +
                ".csv"
              }
              data={dataList}
              onClick={hideUp}
            >
              <Button className="btn btn-primary btn-sm">Export</Button>
            </CSVLink>
          )}
          {filetype == "excel" && (
            <Button className="btn btn-primary btn-sm" onClick={downloadExcel}>
              Export
            </Button>
          )}
          {filetype == "pdf" && (
            <Button
              className="btn btn-primary btn-sm"
              onClick={auditPdfDownload}
              disabled={reportDownloading}
            >
              {reportDownloading ? "Downloading..." : "Download"}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CrExportModal;
