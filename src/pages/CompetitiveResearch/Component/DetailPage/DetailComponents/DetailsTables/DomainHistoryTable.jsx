import { useEffect, useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { CommonSearchBar, getPagination, numericSortFunc } from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import rocketIcon from "../../../../../../assets/images/competitive-research/icons/Dashboard/rocketIcon.svg";

import {
  formatOrganicValues,
  formatToDateOnly,
  sortCaretFormatterFunction,
} from "../../../utils/common";
const DomainHistoryTable = ({
  loading = false,
  handleShowUpdate,
  handleShowProjectPage,
  tableData,
  onClickResearchAgain = () => { },
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  const [filteredTableData, setFilteredTableData] = useState(tableData);
  useEffect(() => {
    setFilteredTableData(tableData);
  }, [tableData]);

  const storedArrayList = localStorage.getItem("domainHistorySectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "address",
      text: `URL (${filteredTableData?.length})`,
      hidden: parsedArrayList?.url === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="text-sm">
            <div className="cr-text-primary">
              {/* <Link
                to={"https://" + item?.address}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.address}
              </Link> */}
              <div
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
                onClick={() => {
                  onClickResearchAgain(
                    item?.address.startsWith("http://") ||
                      item?.address.startsWith("https://")
                      ? item?.address
                      : `https://${item?.address}`,
                    item?.location_name,
                    item?.location_code
                  );
                }}
              >
                {item?.address}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      dataField: "location_name",
      text: "Location Name",
      hidden: parsedArrayList?.location_name === true ? true : false,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "organic_traffic",
      text: "Organic Traffic",
      hidden: parsedArrayList?.organic_traffic === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.organic_traffic);
      },
    },

    {
      dataField: "organic_keywords",
      text: "Organic Keywords",
      hidden: parsedArrayList?.organic_keywords === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.organic_keywords);
      },
    },
    {
      dataField: "organic_traffic_cost",
      text: "Organic Traffic Cost",
      hidden: parsedArrayList?.organic_traffic_cost === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.organic_traffic_cost);
      },
    },
    {
      dataField: "pivot",
      text: "Research Date",
      hidden: parsedArrayList?.pivot === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatToDateOnly(item?.pivot?.created_at);
      },
    },
    {
      dataField: "",
      text: "Action",
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="domain-history-table">
            <button
              className="btn btn-primary gap-2"
              type="button"
              onClick={() => {
                onClickResearchAgain(
                  item?.address.startsWith("http://") ||
                    item?.address.startsWith("https://")
                    ? item?.address
                    : `https://${item?.address}`,
                  item?.location_name,
                  item?.location_code
                );
              }}
            >
              <span>View Report</span>
              <img src={rocketIcon} alt="" />
            </button>
          </div>
        );
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",

    // Handle individual row select/deselect
    onSelect: (row, isSelect) => {
      if (isSelect) {
        setSelectedRows((prev) => [...prev, row]);
      } else {
        setSelectedRows((prev) => prev.filter((r) => r.id !== row.id));
      }
    },

    // Handle "select all" and "deselect all"
    onSelectAll: (isSelect, rows) => {
      if (isSelect) {
        setSelectedRows(rows);
      } else {
        setSelectedRows([]);
      }
    },

    selected: selectedRows.map((r) => r.id), // Mark selected rows
  };

  const tableId = "domainHistorySection";
  const { pagination } = TablePagination(filteredTableData, tableId, 10);

  return (
    <div className="cr-keywords-tab-section mt-16px pb-4">
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={filteredTableData || []}
        columns={columns}
        columnToggle
        search
      >
        {(props) => (
          <>
            <div className="title-list-block flex-wrap p-3 justify-between">
              <div className="w-full">
                <h5 className="mb-0 text-2xl">Domain History</h5>
              </div>
              <CommonSearchBar searchProps={props.searchProps} placeholder="Search for url or location" />
              <div className="flex flex-wrap">
                <div className="download-column-block"></div>
              </div>
            </div>
            <div className=" cr-table">
              <CustomTable
                {...props.baseProps}
                selectRow={selectRow}
                pagination={getPagination(filteredTableData, pagination)}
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
    </div>
  );
};

export default DomainHistoryTable;
