import { useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import {
  getPagination,
} from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import CRTableDownload from "../../../Common/CRTableDownload";import {
  formatOrganicValues,
  sortCaretFormatterFunction,
} from "../../../utils/common";
const CompetitorsTabSectionTable = ({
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
      dataField: "domain",
      text: `Domains (${tableData?.length})`,
      classes: "ps-4",
      headerClasses: "ps-4",
      hidden: parsedArrayList?.domain === true ? true : false,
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
                to={"https://" + item?.domain}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className=""
              >
                {item?.domain}
              </Link>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "comLevel",
      text: <>Com. Level</>,
      formatter: (_, item) => {

        return (
          <div className="text-nowrap flex gap-2">
            
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${item.comLevel ?? 0}%`,
                }}
              />
            </div>
            {item?.comLevel}%
          </div>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
    {
      dataField: "searchVoloum",
      text: "Common Keywords",
      hidden: parsedArrayList?.searchVoloum === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "competition",
      text: "Paid keywords",
      hidden: parsedArrayList?.competition === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "new_keywords_paid",
      text: "New Keywords Paid",
      hidden: parsedArrayList?.new_keywords_paid === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.new_keywords_paid);
      },
    },
    {
      dataField: "avg_position",
      text: "Average Position",
      hidden: parsedArrayList?.avg_position === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.avg_position);
      },
    },
    {
      dataField: "intersections",
      text: "Intersections",
      hidden: parsedArrayList?.intersections === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.intersections);
      },
    },
    {
      dataField: "keyword_total",
      text: "Keyword Total",
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.keyword_total);
      },
    },
    {
      dataField: "estimated_paid_traffic_cost",
      text: "Traffic Cost",
      hidden:
        parsedArrayList?.estimated_paid_traffic_cost === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.estimated_paid_traffic_cost
              ? "$" + formatOrganicValues(item?.estimated_paid_traffic_cost)
              : "-"}
          </span>
        );
      },
    },
  ];


  const tableId = "keywordTabSection";
  const { pagination } = TablePagination(tableData || [], tableId, 10);
  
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
              <h5 className="mb-0 text-2xl medium">New Paid Search Position</h5>
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <CRTableDownload csvdata={tableData || []} />
                </div>
              </div>
            </div>
            <div className=" cr-table">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(tableData || [], pagination)}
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

export default CompetitorsTabSectionTable;
