import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from "../../components/table";
import { CommonSearchBar, errorToast, UrlTooltip } from "../../helper";
import { BacklinkList } from "../../services/backlink";
import { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import DashboardAddProject from "../../components/dashbord-add-project";
import BacklinkCrawlingPopup from "./crawling-popup";
import CustomPagination from "../../components/custom-pagination";
import moment from "moment";

const BackLinksUserDetails = () => {
  const [loading, setLoading] = useState(false);
  const [backlinkData, setBacklinkData] = useState([]);
  const [projectItem, setProjectItem] = useState("");
  const [show, setShow] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const backlink_page = localStorage.getItem('backlink_page');
  const [rowParPage, setRowParPage] = useState(backlink_page ?? '10');

  const handleClose = () => {
    ["project_name", "table_name"]?.forEach((key) => localStorage.removeItem(key));
    setShow(false);
  };

  const handleCloseAdd = () => {
    ["project_name", "table_name"]?.forEach((key) => localStorage.removeItem(key));
    setShowAdd(false);
  };

  useEffect(() => {
    localStorage.setItem('backlink_page', backlink_page ?? '10');
    fetchBacklinkData();
  }, []);

  useEffect(() => {
    if (isUpdated) {
      fetchBacklinkData();
      setIsUpdated(false);
    }
  }, [isUpdated]);

  const fetchBacklinkData = async () => {
    setLoading(true);
    try {
      const { data, status } = await BacklinkList('', rowParPage ?? "10");
      if (status === 200 && data?.status) {
        setBacklinkData(data.data || []);
      }
    } catch (error) {
      errorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = async (label) => {
    setBacklinkData([]);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await BacklinkList(label, rowParPage ?? "15");
        if (status === 200) {
          setBacklinkData(data?.data || []);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  }

  const handleShowRowParPage = async (val) => {
    setBacklinkData([]);
    localStorage.setItem('backlink_page', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await BacklinkList('', val, '', '')
      if (status === 200) {
        setBacklinkData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  }

  const handleShow = (item) => {
    const updatedItem = { ...item, id: item?.project_id };
    setProjectItem(updatedItem);
    if (updatedItem?.url) {
      localStorage.setItem("project_name", btoa(updatedItem?.url));
      localStorage.setItem("table_name", btoa(updatedItem?.id));
    } else if (updatedItem?.url === null) {
      ["project_name", "table_name", "pages_crawled"]?.forEach((key) =>
        localStorage.removeItem(key)
      );
    }
    setShow(true);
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
      dataField: "project_date",
      text: "Project Date",
      sort: true,
      formatter: (_, item) =>
        item?.project_date ? moment(item?.project_date).format("DD/MM/YYYY") : '-',
    },
    {
      dataField: "project_name",
      text: "Project Name",
      formatter: (_, item) => {
        return (
          <>
            {item?.project_name ? <UrlTooltip value={item?.url} title={item?.project_name} /> : '-'}
          </>
        );
      },
    },
    {
      dataField: "backlink_start_time",
      text: "Backlink Start Date & Time",
      sort: true,
      formatter: (_, item) => {
        return (
          <span>
            {item?.backlink_start_time ? moment(item?.backlink_start_time).format("DD/MM/YYYY, HH:mm:ss") : '-'}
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
      dataField: "total_backlinks",
      text: "Total Backlinks",
      formatter: (_, item) => item?.total_backlinks || "-",
    },
    {
      dataField: "status",
      text: "Status",
      formatter: (_, item) => (
        <div className="action-button-block white-space">
          {item?.status === 1 ? (
            <button className="btn btn-done btn-sm">Done</button>
          ) : (
            <button className="btn btn-orange btn-sm">On-going</button>
          )}
        </div>
      ),
    },
    // {
    //   dataField: "ref_page",
    //   text: "Ref Page",
    //   formatter: (_, item) => item?.ref_page || "-",
    // },
    {
      dataField: "ref_domain",
      text: "Ref Domain",
      formatter: (_, item) => item?.ref_domain || "-",
    },
    {
      dataField: "action",
      text: "Action",
      formatter: (_, item) => (
        <div className="action-button-block white-space">
          <button className="btn btn-orange btn-sm" onClick={() => handleShow(item)} > Re-Crawl </button>
        </div>
      ),
    },
  ];
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={backlinkData?.data || []}
        columns={columns}
        search
      >
        {(props) => (
          <>
            <div className="title-list-block mb-0 card-title-list">
              <div className='me-2'>
                <h5 className="text-capitalize mb-0">Backlink</h5>
                <p className="dec-text mt-1"> A descriptive body text comes here </p>
              </div>
              <CommonSearchBar searchProps={props.searchProps} />
            </div>
            <div className="gtable card-table-block">
              <CustomTable
                {...props.baseProps}
                loading={loading}
              />
            </div>
          </>
        )}
      </ToolkitProvider>
      <div className='row g-3 align-items-center mt-1'>
        <div className='col'>
          <div className='show-pagination-block'>
            <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="0">Show All</option>
            </select>
          </div>
        </div>
        <div className='col-md-8'>
          <CustomPagination data={backlinkData} handleChangePage={handleChangePage} />
        </div>
      </div>
      <Modal
        show={show}
        onHide={handleClose}
        keyboard={false}
        backdrop="static"
        centered
        className="backlink-modal"
      >
        <div className="modal-header ghead">
          <h5 className="modal-title">Backlink Analysis</h5>
          <button
            type="button"
            className="btn-close"
            onClick={handleClose}
          ></button>
        </div>
        <div className="modal-body">
          <BacklinkCrawlingPopup
            setShow={setShow}
            projectItem={projectItem}
            setIsUpdated={setIsUpdated}
            setShowAdd={setShowAdd}
            audit_page={true}
          />
        </div>
      </Modal>
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleCloseAdd}
            ></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject
              setIsUpdated={setIsUpdated}
              setShowAdd={setShowAdd}
              setProjectItem={setProjectItem}
              audit_page={true}
              setShow={setShow}
            />
          </div>
        </>
      </Modal>
    </>
  );
};

export default BackLinksUserDetails;
