import { useEffect, useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link, useNavigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  CommonSearchBar,
  getPagination,
  numericSortFunc,
} from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination"; import {
  formatOrganicValues,
  modifyExportCrBacklinksDashboard,
  sortCaretFormatterFunction,
} from "../../../utils/common";
import CRTableDownload from "../../../Common/CRTableDownload";
const BacklinkTabSectionTable = ({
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

  const storedArrayList = localStorage.getItem("backlinkTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "url_from",
      text: `Link Page`,
      hidden: parsedArrayList?.url_from === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="text-sm">
            <div className="cr-text-primary">
              <Link
                to={item?.url_from}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.url_from}
              </Link>
            </div>
          </div>
        );
      },
    },

    // {
    //   dataField: "domain_from_rank",
    //   text: "Domain Score",
    //   hidden: parsedArrayList?.domain_from_rank === true ? true : false,
    //   sort: true,
    //   sortCaret: sortCaretFormatterFunction,
    //   sortFunc: (a, b, order) => numericSortFunc(a, b, order),
    //   headerStyle: () => {
    //     return { minWidth: 150 };
    //   },
    //   formatter: (_, item) => {
    //     return formatOrganicValues(item?.domain_from_rank);
    //   },
    // },
    {
      dataField: "backlink_spam_score",
      text: "Toxic Score",
      hidden: parsedArrayList?.backlink_spam_score === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.backlink_spam_score);
      },
    },
    {
      dataField: "anchor",
      text: "Anchor Text",
      hidden: parsedArrayList?.anchor === true ? true : false,
      headerStyle: () => {
        return { minWidth: 250 };
      },
      formatter: (_, item) => {
        return item?.anchor ? item?.anchor : "-";
      },
    },
    {
      dataField: "last_seen",
      text: "First Seen",
      hidden: parsedArrayList?.last_seen === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return new Date(item?.last_seen).toISOString().split("T")[0];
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

  const tableId = "backlinkTabSection";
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
              <CommonSearchBar searchProps={props.searchProps} placeholder="Search for link" />
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <CRTableDownload
                    csvdata={
                      selectedRows?.length === 0
                        ? filteredTableData
                        : selectedRows || []
                    }
                    exportFunction={modifyExportCrBacklinksDashboard}
                    page_name="backlinks"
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

export default BacklinkTabSectionTable;
