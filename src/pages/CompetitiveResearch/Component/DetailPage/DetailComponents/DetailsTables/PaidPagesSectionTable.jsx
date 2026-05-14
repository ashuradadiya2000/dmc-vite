import { useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link } from "react-router-dom";
import {  Spinner } from "react-bootstrap";
import {
  getPagination,
} from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import CRTableDownload from "../../../Common/CRTableDownload";
import {
  formatOrganicValues,
  sortCaretFormatterFunction,
} from "../../../utils/common";
const PaidPagesSectionTables = ({
  loading = false,
  handleShowUpdate,
  handleShowProjectPage,
  tableData,
}) => {
  const [sortValue, setSortValue] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const storedArrayList = localStorage.getItem("keywordTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "url",
      text: "URL",
      classes: "ps-4",
      headerClasses: "ps-4",
      hidden: parsedArrayList?.url === true ? true : false,
      headerStyle: () => {
        return { minWidth: 300 };
      },
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
      },
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url">
              <Link
                to={item?.url}
                target="_blank"
                style={{ cursor: "pointer" }}
                className=""
              >
                {item?.url}
              </Link>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "traffic_paid",
      text: "Paid Traffic",
      hidden: parsedArrayList?.traffic_paid === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic_paid);
      },
    },
    {
      dataField: "keywords_total_paid",
      text: "Paid keywords",
      hidden: parsedArrayList?.keywords_total_paid === true ? true : false,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.keywords_total_organic ? item?.keywords_total_organic : "-"}
          </span>
        );
      },
    },
    {
      dataField: "traffic_share_paid",
      text: "Traffic Share",
      hidden: parsedArrayList?.traffic_share_paid === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {formatOrganicValues(item?.traffic_share_paid, null, "%")}
          </span>
        );
      },
    },
    {
      dataField: "traffic_cost_paid",
      text: "Total Paid Traffic Cost",
      hidden: parsedArrayList?.traffic_cost_paid === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.traffic_cost_paid
              ? "$" + formatOrganicValues(item?.traffic_cost_paid)
              : "-"}
          </span>
        );
      },
    },
    {
      dataField: "backlinks",
      text: "Backlinks",
      hidden: parsedArrayList?.backlinks === true ? true : false,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span
              className=""
              style={{ cursor: "pointer", color: "#00A4DA", fontWeight: "500" }}
            >
              Show
            </span>
          </div>
        );
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = "keywordTabSection";
  const { pagination } = TablePagination(tableData, tableId, 10);
  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };
  const handleClearSearch = () => {
    setSearchValue("");
  };

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={tableData || []}
        columns={columns}
        columnToggle
      >
        {(props) => (
          <>
            <div className="title-list-block flex-wrap p-3 justify-between">
              <h5 className="mb-0 text-2xl medium">Paid Pages</h5>
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <CRTableDownload csvdata={tableData || []} />
                </div>
              </div>
            </div>
            <div className=" cr-table">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(tableData, pagination)}
                noDataIndication={
                  loading ? (
                    <div className="google-loading">
                      Fetching your data... It can take a few seconds.{" "}
                      <Spinner animation="border" variant="secondary" />
                    </div>
                  ) : (
                    "No Data Found"
                  )
                }
              />
            </div>
          </>
        )}
      </ToolkitProvider>
    </>
  );
};

export default PaidPagesSectionTables;
