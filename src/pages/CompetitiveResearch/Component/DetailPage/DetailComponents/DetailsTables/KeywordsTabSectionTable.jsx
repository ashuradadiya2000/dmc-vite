import { useEffect, useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Link } from "react-router-dom";
import { Dropdown, Spinner } from "react-bootstrap";
import {
  CommonSearchBar,
  getPagination,
  numericSortFunc,
} from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import OrganicSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/organic-serp.svg";
import peopleAlsoAskSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/people-also-ask-serp.svg";
import peopleAlsoSearchSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/people-also-search-serp.svg";
import imageSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/images-serp.svg";
import relatedSearchesSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/related-search-serp.svg";
import videoSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/video-serp.svg";
import perspectiveSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/perspective-serp.svg";
import featuredSnippetSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/featured-snippet-serp.svg";
import discussionFormatSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/discussion-format-serp.svg";
import aiOverviewSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/ai-overview-serp.svg";
import compareSitesSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/compare-sites-serp.svg";
import foundOnWebSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/found-on-web-serp.svg";
import googleReviewsSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/google-reviews-serp.svg";
import knowledgeGraphSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/knowledge-graph-serp.svg";
import paidSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/paid-serp.svg";
import shortVideosSerp from "../../../../../../assets/images/competitive-research/icons/DetailPage/serpIcons/short-videos-serp.svg";
import CrCustomToggleList from "../../../Common/Cr-Custom-Toggle-List";
import {
  formatOrganicValues,
  formatSnakeToCapitalize,
  modifyExportCrKeywordsDashboard,
  sortCaretFormatterFunction,
} from "../../../utils/common";
import { BiColumns } from "react-icons/bi";
import TooltipCR from "../../../Common/TooltipCR";
import CRTableDownload from "../../../Common/CRTableDownload";
import SearchSelect from "../../../../../../components/select";
import TableShimmer from "../../../Common/TableShimmer";
import { components } from "react-select";

const CustomMenu = (props) => {
  return (
    <components.MenuList {...props}>
      {/* Toggle / Checkbox */}
      <div className="px-3 py-2 border-b flex items-center justify-between">
        <label className="text-sm font-medium">Only New Keywords</label>
        <input
          type="checkbox"
          checked={props.selectProps.onlyNew}
          onChange={() =>
            props.selectProps.setOnlyNew(!props.selectProps.onlyNew)
          }
        />
      </div>

      {/* Default Options */}
      {props.children}
    </components.MenuList>
  );
};

const KeywordsTabSectionTable = ({
  loading = false,
  handleShowUpdate,
  handleShowProjectPage,
  tableData,
  title = "Organic Keywords",
  exportPageName = "keywords",
  moreKeywordsLoading,
  keywordsDataLimit,
  setKeywordsDataLimit,
  onlyNew,
  setOnlyNew,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  const [filteredTableData, setFilteredTableData] = useState(tableData);
  useEffect(() => {
    setFilteredTableData(tableData);
  }, [tableData]);

  const tableIdName = "keywordTabSectionTable";
  const storedArrayList = localStorage.getItem(tableIdName);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "keyword",
      text: `Keywords (${filteredTableData?.length})`,
      hidden: parsedArrayList?.keyword === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url">{item?.keyword}</span>
            {item?.is_new && <span className="cr-new-table-badge">New</span>}
          </div>
        );
      },
    },
    {
      dataField: "keyword_difficulty",
      text: "Difficulty",
      hidden: parsedArrayList?.keyword_difficulty === true ? true : false,
      headerStyle: () => {
        return { minWidth: 120 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      formatter: (_, item) => {
        return (
          <div className={` ${item?.keyword_difficulty <= 20 ? "green-difficulty-badge" : item?.keyword_difficulty <= 50 ? "yellow-difficulty-badge" : "red-difficulty-badge"}`} >
            <span className="dot"></span>
            <span className="difficulty-text">{item?.keyword_difficulty}</span>
          </div>
        );
      },
    },
    {
      dataField: "position",
      text: "Position",
      hidden: parsedArrayList?.position === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      sortCaret: sortCaretFormatterFunction,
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
      dataField: "search_volume",
      text: "Search Volume",
      hidden: parsedArrayList?.search_volume === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
    },
    {
      dataField: "search_intent_info",
      text: "Search Intent",
      hidden: parsedArrayList?.search_intent_info === true ? true : false,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <div className="search-intent-container">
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
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        const features = item?.serp_features?.split(",") || [];
        // Map of feature keys to their JSX/icon components
        const featureIcons = {
          organic: <img src={OrganicSerp} className="h-4 w-4" alt="Organic" />,
          people_also_ask: <img src={peopleAlsoAskSerp} className="h-4 w-4" alt="People also ask" />,
          people_also_search: <img src={peopleAlsoSearchSerp} className="h-4 w-4" alt="People also search" />,
          images: <img src={imageSerp} className="h-4 w-4" alt="Images" />,
          related_searches: <img src={relatedSearchesSerp} className="h-4 w-4" alt="Related searches" />,
          video: <img src={videoSerp} className="h-4 w-4" alt="Video" />,
          perspective: <img src={perspectiveSerp} className="h-4 w-4" alt="Perspective" />,
          featured_snippet: <img src={featuredSnippetSerp} className="h-4 w-4" alt="Featured snippet" />,
          discussions_and_forums: <img src={discussionFormatSerp} className="h-4 w-4" alt="Discussions and forums" />,
          ai_overview: <img src={aiOverviewSerp} className="h-4 w-4" alt="AI overview" />,
          compare_sites: <img src={compareSitesSerp} className="h-4 w-4" alt="Compare sites" />,
          found_on_web: <img src={foundOnWebSerp} className="h-4 w-4" alt="Found on web" />,
          google_reviews: <img src={googleReviewsSerp} className="h-4 w-4" alt="Google reviews" />,
          knowledge_graph: <img src={knowledgeGraphSerp} className="h-4 w-4" alt="Knowledge graph" />,
          paid: <img src={paidSerp} className="h-4 w-4" alt="Paid" />,
          short_videos: <img src={shortVideosSerp} className="h-4 w-4" alt="Short videos" />,
        };

        if (features.length) {
          return (
            <div className="flex items-center gap-2 text-base">
              {features.map((key, i) => (
                <span key={i}>
                  <TooltipCR
                    values={formatSnakeToCapitalize(key)}
                    icons={
                      featureIcons[key] ?? (
                        <span className="text-gray-400">-</span>
                      )
                    }
                  />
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
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.cpc, "$", null, 2);
      },
    },
    {
      dataField: "url",
      text: "URL",
      hidden: parsedArrayList?.url === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url">
              <Link to={item?.url} target="_blank" style={{ cursor: "pointer", textDecoration: "underline" }} className="" >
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
      text: "Traffic Cost",
      hidden: parsedArrayList?.traffic_cost === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic_cost, "$");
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
  const tableId = "keywordTabSection";
  const { pagination } = TablePagination(filteredTableData, tableId, 10);
  const keywordsDataOptions = [
    { value: 500, name: "500 keywords" },
    { value: 1000, name: "1000 keywords" },
    { value: 2000, name: "2000 keywords" },
  ];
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
              <h5 className="mb-0 text-2xl">{title}</h5>
              <CommonSearchBar
                searchProps={props.searchProps}
                placeholder="Search keyword"
                className="ms-auto"
              />
              {/* <SearchSelect
                options={keywordsDataOptions || []}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.value}
                onChange={(obj) => setKeywordsDataLimit(obj)}
                menuPortalTarget={document.body}
                value={keywordsDataLimit ?? 100}
                placeholder="select data limit"
                className="keyword-table-dropdown"
                isDisabled={moreKeywordsLoading}
              /> */}
              <SearchSelect
                options={keywordsDataOptions}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.value}
                onChange={(obj) => setKeywordsDataLimit(obj)}
                menuPortalTarget={document.body}
                value={keywordsDataLimit}
                placeholder="select data limit"
                className="keyword-table-dropdown"
                isDisabled={moreKeywordsLoading}
                components={{ MenuList: CustomMenu }}
                onlyNew={onlyNew}
                setOnlyNew={setOnlyNew}
              />

              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <CRTableDownload
                    csvdata={selectedRows?.length === 0 ? filteredTableData : selectedRows || []}
                    exportFunction={modifyExportCrKeywordsDashboard}
                    page_name={exportPageName}
                  />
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
                        tableId={tableIdName}
                        initialHiddenColumns={[]}
                        main_dashboard={true}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
            </div>
            <div className=" cr-table">
              {moreKeywordsLoading ? (
                <TableShimmer />
              ) : (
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
              )}
            </div>
          </>
        )}
      </ToolkitProvider>
    </>
  );
};

export default KeywordsTabSectionTable;
