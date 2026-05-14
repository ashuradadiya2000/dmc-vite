import  { useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link,  } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import { CommonSearchBar, getPagination } from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import CRTableDownload from "../../../Common/CRTableDownload";
import ThreeDots from "../../../../../../assets/images/competitive-research/icons/DetailPage/threeDots.svg";
import CrCustomToggleList from "../../../Common/Cr-Custom-Toggle-List";

import { sortCaretFormatterFunction } from "../../../utils/common";
import { BiColumns } from "react-icons/bi";
const RankingChangesSectionTable = ({
  loading = false,
  handleShowUpdate,
  handleShowProjectPage,
}) => {
  const [selectedFilterTab, setSelectedFilterTab] = useState([]);
  const storedArrayList = localStorage.getItem("keywordTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "keywords",
      text: "Keywords (4,829)",
      hidden: parsedArrayList?.keywords === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
      },
      sortCaret: sortCaretFormatterFunction,
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url">
              <Link
                to={item?.url}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className=""
              >
                {item?.keywords}
              </Link>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "difficulty",
      text: "Difficulty",
      hidden: parsedArrayList?.difficulty === true ? true : false,
      headerStyle: () => {
        return { minWidth: 120 };
      },
      sort: true,
      sortCaret: sortCaretFormatterFunction,

      formatter: (_, item) => {
        return (
          <div
            className={` ${
              item?.difficultyColor === "green"
                ? "green-difficulty-badge"
                : "yellow-difficulty-badge"
            }`}
          >
            <span className="dot"></span>
            <span className="difficulty-text">{item?.difficulty}</span>
          </div>
        );
      },
    },
    {
      dataField: "position",
      text: "Position",
      hidden: parsedArrayList?.position === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <div className="flex gap-1 items-center" style={{ color: "#3F4553" }}>
            <i className="ri-star-fill "></i>
            <span className="semi-bold">{item?.position}</span>
          </div>
        );
      },
    },
    {
      dataField: "searchVoloum",
      text: "Search Volume",
      hidden: parsedArrayList?.searchVoloum === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "searchIntent",
      text: "Search Intent",
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      hidden: parsedArrayList?.searchIntent === true ? true : false,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="search-intent-container">
            {item?.searchIntent.split(" ").map((intent, index) => (
              <span
                key={index}
                className={`search-intent-badge intent-${intent}`}
              >
                {intent}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      dataField: "serpFeatures",
      text: "SERP Features",
      hidden: parsedArrayList?.serpFeatures === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="flex items-center gap-2 text-base">
            <span className="semibold">{"</>"}</span>
            <i className="ri-star-fill "></i>
            <span className="semibold">{"?"}</span>
            <i className="ri-search-line"></i>
            <i className="ri-image-2-fill"></i>
          </div>
        );
      },
    },
    {
      dataField: "competition",
      text: "Competition",
      hidden: parsedArrayList?.competition === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "cpc",
      text: "CPC",
      hidden: parsedArrayList?.cpc === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return <span className="">{item?.cpc ? "$" + item?.cpc : "-"}</span>;
      },
    },
    {
      dataField: "url",
      text: "URL",
      hidden: parsedArrayList?.url === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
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
                style={{ cursor: "pointer", textDecoration: "underline" }}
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
      dataField: "traffic",
      text: "Traffic",
      hidden: parsedArrayList?.traffic === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "trafficShare",
      text: "Traffic Share",
      hidden: parsedArrayList?.trafficShare === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "trafficCost",
      text: "Traffic Cost",
      hidden: parsedArrayList?.trafficCost === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "dots",
      text: "",
      headerStyle: () => {
        return { minWidth: 40 };
      },
      formatter: (_, item) => {
        return (
          <div
            className="flex gap-1 items-center "
            style={{ color: "#3F4553" }}
          >
            <img src={ThreeDots} className="text-xl cursor-pointer" />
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
  const tabs = [
    { label: "Improved", count: 0 },
    { label: "Decreased", count: 1 },
    { label: "New", count: 10 },
    { label: "Lost", count: 21 },
  ];

  const handleTabClick = (tabLabel) => {
    setSelectedFilterTab(
      (prev) =>
        prev.includes(tabLabel)
          ? prev.filter((tab) => tab !== tabLabel) // Deselect if already selected
          : [...prev, tabLabel] // Select if not selected
    );
  };

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={tableData || []}
        columns={columns}
        columnToggle
        search
      >
        {(props) => (
          <>
            <div className="title-list-block flex-wrap p-3 justify-between">
              <div className="table-search-and-filter-container  no-scrollbar">
                <CommonSearchBar searchProps={props.searchProps}/>
                <div className="cr-table-filter-tabs  no-scrollbar">
                  {tabs.map((tab) => (
                    <div
                      key={tab.label}
                      className={`cr-table-tab ${
                        selectedFilterTab.includes(tab.label)
                          ? "cr-table-active"
                          : ""
                      }`}
                      onClick={() => handleTabClick(tab.label)}
                    >
                      {tab.label} ({tab.count})
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <button className="primary-small-btn-outline-with-no-border rounded-lg">
                    <i className="ri-delete-bin-6-line text-xl"></i>
                    Delete
                  </button>
                  <button className="primary-small-btn-outline-with-no-border rounded-lg">
                    <i className="ri-file-copy-line text-xl"></i>
                    Copy
                  </button>
                  <CRTableDownload csvdata={tableData || []} />
                  <Dropdown
                    className="status-dropdown text-end"
                    autoClose="outside"
                  >
                    <Dropdown.Toggle
                      id="analytics-dropdown"
                      className="primary-gray-btn-outline rounded-lg-important"
                    >
                      <BiColumns />
                      Columns
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="analytics-dropdown-menu">
                      <CrCustomToggleList
                        {...props.columnToggleProps}
                        tableId="ranking_dashboard"
                        initialHiddenColumns={[]}
                        main_dashboard={true}
                        removeDotsColumn={true}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
            </div>
            <div className=" cr-table">
              <CustomTable
                {...props.baseProps}
                selectRow={selectRow}
                pagination={getPagination(tableData, pagination)}
                loading={loading}
              />
            </div>
          </>
        )}
      </ToolkitProvider>
    </>
  );
};

export default RankingChangesSectionTable;
