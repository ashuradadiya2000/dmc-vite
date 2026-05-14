import { useEffect, useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link,  } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { CommonSearchBar, getPagination, numericSortFunc } from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import {
  formatOrganicValues,
  modifyExportCrPagesDashboard,
  sortCaretFormatterFunction,
} from "../../../utils/common";
import CRTableDownload from "../../../Common/CRTableDownload";
const PagesTabSectionTable = ({
  loading = false,
  handleShowUpdate,
  handleShowProjectPage,
  tableData,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [filteredTableData, setFilteredTableData] = useState(tableData);

  useEffect(() => {
    setFilteredTableData(tableData);
  }, [tableData]);

  const storedArrayList = localStorage.getItem("pagesTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "url",
      text: `URL (${filteredTableData?.length})`,
      hidden: parsedArrayList?.url === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="text-sm">
            <div className="cr-text-primary">
              <Link
                to={item?.url}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.url}
              </Link>
            </div>
          </div>
        );
      },
    },

    {
      dataField: "traffic",
      text: "Total Traffic",
      hidden: parsedArrayList?.traffic === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic);
      },
    },
    {
      dataField: "traffic_cost",
      text: "Total Traffic Cost",
      hidden: parsedArrayList?.traffic_cost === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.traffic_cost
              ? "$" + formatOrganicValues(item?.traffic_cost)
              : "-"}
          </span>
        );
      },
    },

  ];

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,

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

  const tableId = "pagesTabSection";
  const { pagination } = TablePagination(filteredTableData, tableId, 10);

  return (
    <>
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
              {/* <h5 className="mb-0 text-2xl">Organic Keywords</h5> */}
              <CommonSearchBar searchProps={props.searchProps} placeholder="Search for url" />
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <CRTableDownload
                    csvdata={
                      selectedRows?.length === 0
                        ? filteredTableData
                        : selectedRows || []
                    }
                    exportFunction={modifyExportCrPagesDashboard}
                    page_name="pages"
                  />
                </div>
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
    </>
  );
};

export default PagesTabSectionTable;
