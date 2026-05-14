import TablePagination from "../../components/table/table-pagination";
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from "../../components/table";
import { CommonSearchBar, formatMoney, getPagination, UrlTooltip } from "../../helper";
import { WebsiteAuditList, AuditProjectCrawling, } from "../../services/website-audit";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { isValidHttpUrl, socialMediaNotExcluded, errorToast, } from "../../helper";
import { LimitCard } from "../../components/icons/icons";
import ConnectAdminModal from "../SubscriptionPlanList/ConnectAdmin-modal";
import { useSelector } from "react-redux";
import { Modal } from "react-bootstrap";
import AuditCrawlingPopup from "./audit-crawling-popup";
import moment from "moment";

const AuditUserDetails = () => {
  const [loading, setLoading] = useState(false);
  const [websiteAuditData, setWebsiteAuditData] = useState([]);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [exitLimit, setExitLimit] = useState(false);
  const [show, setShow] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  const handleClose = () => {
    setShow(false);
  };
  const [recrawlStatus, setRecrawlStatus] = useState(false);
  const [recrawlPopupData, setRecrawlPopupData] = useState(false);

  const handleRecrawlShow = (value) => {
    setShow(true);
    setRecrawlStatus(true);

    setRecrawlPopupData({
      id: value?.project_id,
      url: value?.url,
      project_crawl_count: value?.project_crawl_count

    });
    localStorage.setItem('project_crawl_count', value.project_crawl_count);
  };

  const handleConnectClose = () => {
    setExitLimit(false);
  };

  useEffect(() => {
    if (isUpdated) {
      fetchWebsiteAuditData();
    }
  }, [isUpdated]);

  useEffect(() => {
    fetchWebsiteAuditData();
  }, []);

  const fetchWebsiteAuditData = async () => {
    setLoading(true);
    try {
      const { data, status } = await WebsiteAuditList();
      if (status === 200 && data?.status) {
        setWebsiteAuditData(data.data || []);
      }
    } catch (error) {
      errorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReAudit = async (item) => {
    try {
      setLoading(true);

      const limit = localStorage.getItem("selected_limit");
      const project_crawl_count =
        localStorage.getItem("project_crawl_count") ?? 0;
      const limitValue = JSON.parse(limit) ?? {
        value: project_crawl_count ?? 100,
        label: project_crawl_count ?? 100,
      };

      const url = item?.project_url || item?.url;
      if (!url) {
        toast.error("Missing URL for project");
        return;
      }

      if (!isValidHttpUrl(url)) {
        toast.error("Oops! The URL you entered is invalid.");
        return;
      }

      if (socialMediaNotExcluded(url)) {
        toast.error(
          `Crawling is restricted for social media links like: ${url}`
        );
        return;
      }

      const formData = new FormData();
      formData.append("url", url);
      const isReCrawl = item?.seo_status === 4 ? 0 : item?.status === 1 ? 1 : 0;
      formData.append("is_re_crawl", isReCrawl);
      formData.append("max_crawl_pages", limitValue.value);

      const { data, status } = await AuditProjectCrawling(
        item.project_id,
        formData
      );

      if (status === 200 && data?.status) {
        localStorage.setItem("seo_audit_available", data?.data?.seo_status);
        localStorage.setItem("pages_crawled", limitValue.value);
        toast.success(data?.message || "Audit started successfully.");
        fetchWebsiteAuditData();
      }
    } catch (err) {
      if (err?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(err);
      }
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: "signup_date",
      text: "Signup Date",
      sort: true,
      formatter: (_, item) => item?.signup_date ? moment(item?.signup_date).format("DD/MM/YYYY") : '-',
    },
    {
      dataField: "email_id",
      text: "Email ID",
      formatter: (_, item) => item?.email_id || "-",
    },
    {
      dataField: "project_date",
      text: "Project Date",
      formatter: (_, item) => item?.project_date ? moment(item?.project_date).format("DD/MM/YYYY") : '-',
    },
    {
      dataField: "project_name",
      text: "Project Name",
      formatter: (_, item) => {
        return (
          <>
            {item?.project_name ? <UrlTooltip value={item?.url} title={item?.project_name} /> : "-"}
          </>
        );
      },
    },
    {
      dataField: "audit_start_time",
      text: "Audit Start Date & Time",
      sort: true,
      formatter: (_, item) => {
        return (
          <span>
            {item?.audit_start_time ? moment(item?.audit_start_time).format("DD/MM/YYYY, HH:mm:ss") : '-'}
          </span>
        );
      },
    },
    {
      dataField: "completion_time",
      text: "Completion Time",
      sort: true,
      formatter: (_, item) => {
        return (
          <span>
            {item?.completion_time ? moment(item?.completion_time).format("DD/MM/YYYY, HH:mm:ss") : '-'}
          </span>
        );
      },
    },
    {
      dataField: "status",
      text: "Status",
      formatter: (_, item) => {
        const status = item?.status === 2 ? "Done" : item?.status === 1 ? "On-going" : "Error";
        return (
          <div className="action-button-block white-space">
            {status === "Error" ? (
              <button className="btn btn-dangers btn-sm">Cancel</button>
            ) : status === "Done" ? (
              <button className="btn btn-done btn-sm">Done</button>
            ) : (
              <button className="btn btn-orange btn-sm">Re-audit</button>
            )}
          </div>
        );
      },
    },
    {
      dataField: "pages_crawled",
      text: "Pages Crawled",
      formatter: (_, item) => item?.pages_crawled ? `${item.pages_crawled} / ${item.project_crawl_count}` : "-",
    },
    {
      dataField: "site_health",
      text: "Site Health",
      formatter: (_, item) =>
        item?.site_health ? `${item.site_health?.toFixed(1)}%` : "-",
    },
    {
      dataField: "errors",
      text: "Errors",
      formatter: (_, item) => formatMoney(item?.errors) || 0,
    },
    {
      dataField: "warnings",
      text: "Warnings",
      formatter: (_, item) => formatMoney(item?.warnings) || 0,
    },
    {
      text: "Action",
      formatter: (_, item) => (
        <div className="action-button-block white-space">
          {item?.status === 0 ? (
            <button className="btn btn-dangers btn-sm"> Cancel </button>
          ) : (
            <button className="btn btn-orange btn-sm" onClick={() => handleRecrawlShow(item)} > Re-crawl </button>
          )}
        </div>
      ),
    },
  ];

  const tableId = "audit_user_table";
  const { pagination } = TablePagination(websiteAuditData, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={websiteAuditData || []}
        columns={columns}
        search
      >
        {(props) => (
          <>
            <div className="title-list-block mb-0 card-title-list">
              <div className='me-2'>
                <h5 className="text-capitalize mb-0">Website Audit</h5>
                <p className="dec-text mt-1"> A descriptive body text comes here </p>
              </div>
              <CommonSearchBar searchProps={props.searchProps} />
            </div>
            <div className="gtable mb-4 card-table-block">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(websiteAuditData, pagination)}
                loading={loading}
              />
            </div>

            {userInfo?.parent_id ? (
              <ConnectAdminModal show={exitLimit} onHide={handleConnectClose} />
            ) : (
              exitLimit && <LimitCard onClose={setExitLimit} />
            )}
          </>
        )}
      </ToolkitProvider>
      <Modal
        show={show}
        onHide={handleClose}
        keyboard={false}
        backdrop="static"
        centered
      >
        <div className="modal-header ghead">
          <h5 className="modal-title"> {recrawlStatus ? "Recrawl Site Audit" : "Connect Site Audit"} </h5>
          <button type="button" className="btn-close" onClick={handleClose} ></button>
        </div>
        <div className="modal-body">
          <AuditCrawlingPopup
            setShow={setShow}
            recrawlStatus={recrawlStatus}
            projectItem={recrawlPopupData}
            setIsUpdated={setIsUpdated}
            audit_user_page={true}
          />
        </div>
      </Modal>
    </>
  );
};

export default AuditUserDetails;
