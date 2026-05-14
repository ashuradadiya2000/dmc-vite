import  { useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link, } from "react-router-dom";
import {Spinner } from "react-bootstrap";
import {
  getPagination,
} from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import CRTableDownload from "../../../Common/CRTableDownload";
import ThreeDots from "../../../../../../assets/images/competitive-research/icons/DetailPage/threeDots.svg";
import {
  formatOrganicValues,
  sortCaretFormatterFunction,
} from "../../../utils/common";

const PaidKeywordsSectionTable = ({ loading = false, tableData }) => {
  const [sortValue, setSortValue] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const storedArrayList = localStorage.getItem("keywordTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const getColorClass = (KD) => {
    const value = parseInt(KD, 10);
    if (value >= 0 && value <= 40) return "kd-green";
    if (value >= 41 && value <= 60) return "kd-yellow";
    if (value >= 61 && value <= 80) return "kd-orange";
    return "kd-red";
  };

  const columns = [
    {
      dataField: "ad",
      text: "Ad",
      hidden: parsedArrayList?.ad === true ? true : false,
      headerStyle: () => {
        return { minWidth: 80 };
      },
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      formatter: (_, item) => {
        return (
          <div
            className={` ${
              item?.ad ? "green-color-chips" : "yellow-difficulty-badge"
            }`}
          >
            <span className="difficulty-text">Ad</span>
          </div>
        );
      },
    },
    {
      dataField: "keywords",
      text: `Keywords (${tableData?.length ?? 0})`,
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
                {item?.keyword}
              </Link>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "position",
      text: "Position",
      hidden: parsedArrayList?.position === true ? true : false,
      sort: true,
      headerStyle: () => {
        return { minWidth: 120 };
      },
      sortCaret: sortCaretFormatterFunction,
      formatter: (_, item) => {
        return (
          <div className="flex gap-1 items-center" style={{ color: "#3F4553" }}>
            <i className="ri-star-fill "></i>
            <span className="semi-bold">{item?.position ?? 0}</span>
          </div>
        );
      },
    },
    // {
    //   dataField: "difficulty",
    //   text: "Difficulty",
    //   hidden: parsedArrayList?.difficulty === true ? true : false,
    //   headerStyle: () => {
    //     return { minWidth: 120 };
    //   },
    //   sort: true,
    //   sortCaret: sortCaretFormatterFunction,
    //   formatter: (_, item) => {
    //     return (
    //       <div
    //         //   className={` ${
    //         //     item?.difficultyColor === "green"
    //         //       ? "green-difficulty-badge"
    //         //       : "yellow-difficulty-badge"
    //         //   }`}
    //         className={` ${"green-difficulty-badge"}`}
    //       >
    //         <span className="difficulty-text medium">new</span>
    //       </div>
    //     );
    //   },
    // },
    {
      dataField: "keyword_difficulty",
      text: "Difficulty",
      hidden: parsedArrayList?.keyword_difficulty === true ? true : false,
      headerStyle: () => {
        return { minWidth: 120 };
      },
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      formatter: (_, item) => {
        return (
          <div
            className={` ${
              item?.keyword_difficulty <= 20
                ? "green-difficulty-badge"
                : item?.keyword_difficulty <= 50
                ? "yellow-difficulty-badge"
                : "red-difficulty-badge"
            }`}
          >
            <span className="dot"></span>
            <span className="difficulty-text">{item?.keyword_difficulty}</span>
          </div>
        );
      },
    },
    {
      dataField: "block",
      text: "Block",
      hidden: parsedArrayList?.block === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="flex items-center gap-2 text-base">
            <i className="ri-file-list-3-line"></i>
          </div>
        );
      },
    },
    {
      dataField: "search_volume",
      text: "Search Volume",
      hidden: parsedArrayList?.search_volume === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "KD",
      text: "KD%",
      sort: true,
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <div className="kd-container">
            <span className={`kd-badge ${getColorClass(item?.KD)}`}></span>
            <span>{item?.KD}</span>
          </div>
        );
      },
    },
    {
      dataField: "search_intent_info",
      text: "Search Intent",
      sort: true,
      hidden: parsedArrayList?.search_intent_info === true ? true : false,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="search-intent-container">
            {/* {item?.searchIntent?.split(" ").map((intent, index) => (
                  <span
                    key={index}
                    className={`search-intent-badge intent-${intent}`}
                  >
                    {intent}
                  </span>
                ))} */}

            <span className={`search-intent-badge intent-I`}>
              {item?.search_intent_info}
            </span>
          </div>
        );
      },
    },
    {
      dataField: "serp_features",
      text: "SERP Features",
      hidden: parsedArrayList?.serp_features === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      // formatter: (_, item) => {
      //   return (
      //     <div className="flex items-center gap-2 text-base">
      //       <span className="semibold">{"</>"}</span>
      //       <i className="ri-star-fill "></i>
      //       <span className="semibold">{"?"}</span>
      //       <i className="ri-search-line"></i>
      //       <i className="ri-image-2-fill"></i>
      //     </div>
      //   );
      // },
      formatter: (_, item) => {
        // const features = "organic,people_also_ask,images,people_also_search,related_searches"?.split(",") || [];
        const features = item?.serp_features?.split(",") || [];

        // Map of feature keys to their JSX/icon components
        const featureIcons = {
          organic: <span className="semibold">{"</>"}</span>,
          people_also_ask: <span className="semibold">{"?"}</span>,
          people_also_search: <i className="ri-search-line"></i>,
          images: <i className="ri-image-2-fill"></i>,
          related_searches: <i className="ri-menu-search-line"></i>,
        };
        if (features.length) {
          return (
            <div className="flex items-center gap-2 text-base">
              {features.map((key, i) => (
                <span key={i}>
                  {featureIcons[key] ?? (
                    <span className="text-gray-400">-</span>
                  )}
                </span>
              ))}
            </div>
          );
        } else {
          return "-";
        }
      },
    },
    {
      dataField: "competition_level",
      text: "Competition",
      hidden: parsedArrayList?.competition_level === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return item?.competition_level ? item?.competition_level : "-";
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
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic);
      }
    },
    {
      dataField: "traffic_share",
      text: "Traffic Share",
      hidden: parsedArrayList?.traffic_share === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic_share, null, "%");
      }
    },
    {
      dataField: "traffic_cost",
      text: "Traffic Cost",
      hidden: parsedArrayList?.traffic_cost === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic_cost,"$");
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
                selectRow={selectRow}
                pagination={getPagination(tableData, pagination)}
                noDataIndication={
                  loading ? (
                    <div className="google-loading">
                      Fetching your data... It can take a few seconds.{" "}
                      <Spinner animation="border" variant="secondary" />
                    </div>
                  ) : (
                   <div className="" style={{margin:"10px 0"}}>  "No Data Found"</div>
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

export default PaidKeywordsSectionTable;
