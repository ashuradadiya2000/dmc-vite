import React, { useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import map_ranking from "../../../../assets/images/icons/local_pack.png";
import moment from "moment";
import { Link } from "react-router-dom";
import Popover from "react-bootstrap/Popover";
import CustomTable from "../../../../components/table";
import SerpIcons from "../../../../components/serp-icon";
import { formatCash, getPagination, isArrayValid } from "../../../../helper";
import ToolTipCustom from "../../../../components/tooltip";
import TablePagination from "../../../../components/table/table-pagination";
import { serpIconList } from "../../../../components/serp-icon/serpicons";
import { useSelector } from "react-redux";

const KeywordPositionList = ({ data, date_column, setKeywordPosition, keywordPosition, selectkeywords, setSelectkeywords, setCheckedAll, loading, setSelectkeywordsId, selectkeywordsId }) => {
  const [selected, setSelected] = useState([]);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);

  const showSerphandle = (e) => {
    if (e.currentTarget.parentNode.getAttribute('show') == 'true') {
      e.currentTarget.parentNode.setAttribute('show', false);
    } else {
      const classes = document.querySelectorAll('.serp-icon');
      classes.forEach((element) => {
        element.removeAttribute('show')
      })
      e.stopPropagation();
      e.currentTarget.parentNode.setAttribute('show', true);
    }
  }

  const columns = [
    {
      id: 1,
      dataField: "keyword",
      text: <>Keyword <ToolTipCustom values="See what search queries are driving user views and gain valuable insights to optimize your content strategy." /></>,
      sort: true,
      classes: 'highlight-title',
      formatter: (_, item) => {
        return (
          <>
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip" id="tooltip">{item?.keyword}</Tooltip>}
            >
              <span className="title-text">{item?.keyword}</span>
            </OverlayTrigger>
          </>
        )
      }
    },
    {
      id: 2,
      dataField: "is_updated",
      text: <>SERP Feature <ToolTipCustom values={selectedLocation?.search_engine === 1 || selectedLocation?.search_engine === 2 ? "The SERP feature is not functioning at the moment. Stay tuned for updates." : "SERP features are special elements that appear in search engine results pages, providing users with quick and relevant information."} /></>,
      formatter: (_, item) => {
        return (
          <div className="serp-icon">
            {item?.is_updated == 1 || item?.status == 1 ? (
              <>
                {item?.green && Object.keys(item.green).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 1 ? true : false} />
                ))}
                {item?.grey && Object.keys(item.grey).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 0 ? false : true} />
                ))}
                <button onClick={showSerphandle} className="more-btn"> <i className="ri-more-line"></i> </button>
              </>
            ) : (
              "Updating"
            )}
          </div>
        );
      },
    },
    {
      id: 3,
      dataField: "search_volume",
      text: <>Search Vol. <ToolTipCustom values="The monthly average number of searches for this keyword, based on data from Google Keyword Planner." /></>,
      sort: true,
      formatter: (_, item) => {
        return (
          <>
            {item?.status == 1 ? (formatCash(item?.search_volume)) : "Updating"}
          </>
        )
      }
    },
    {
      id: 6,
      dataField: "href",
      text: <>URL <ToolTipCustom values="This represents the web address where your site was discovered in search results. The number on the right indicates any changes to this URL in the search results.
      A blue icon signifies that the site has been discovered through the specified URL in the search results.
      On the other hand, a grey icon indicates that the site was not found among these search results.
      Lastly, a red icon suggests that although the site is present in the SERP, it was located via a different URL than what was initially intended for this keyword."/></>,
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return item?.href == "None" ? (
          " - "
        ) : item?.is_updated == 1 ? (
          <>
            <span onClick={(e) => e.stopPropagation()}>
              {item?.href_tool_tip?.length > 0 ?
                <OverlayTrigger
                  trigger={["focus"]}
                  rootClose
                  overlay={
                    <Popover id="popover-contained">
                      <Popover.Body>
                        <p className="mb-2">Url Changes History</p>
                        {isArrayValid(item?.href_tool_tip).map((el, i) => {
                          const newUrl = el?.href && new URL(el?.href);
                          return (
                            <div key={i} className="url-list">
                              <span>{el?.date}</span>
                              <Link to={newUrl?.origin} target="_blank"> {el?.href} </Link>
                            </div>
                          );
                        })
                        }
                      </Popover.Body>
                    </Popover>
                  }
                >
                  <button type="button" className="href-link" >
                    <i className="ri-link font-size-16"></i>
                  </button>
                </OverlayTrigger> : <span className="href-link text-dark"><i className="ri-link font-size-16"></i></span>}
              {item?.href_tool_tip?.length > 1 ? <><span className="link-count">{item?.href_tool_tip?.length}</span></> : ""}
            </span>
          </>
        ) : (
          "Updating"
        );
      },
    },
    {
      id: 7,
      dataField: "created_at",
      text: "Add Date",
      width: 70,
      sort: true,
      sortFunc: (a, b, order) => {
        if (order === "asc") {
          return Date.parse(a) - Date.parse(b);
        } else {
          return Date.parse(b) - Date.parse(a);
        }
      },
      formatter: (_, item) =>
        item?.created_at ? (
          <span> {moment(item?.created_at).format("DD MMM YYYY")} </span>
        ) : (
          "-"
        ),
    },
    {
      id: 8,
      dataField: "search_date",
      text: "Last Update",
      sort: true,
      formatter: (_, item) =>
        item?.is_updated == 1 || item?.status == 1 ? (
          <span> {moment(item?.search_date).format("DD MMM YYYY")} </span>
        ) : (
          "Updating"
        ),
    },
    {
      id: 9,
      dataField: "keyword_difficulty",
      text: <>Difficulties <ToolTipCustom values="This evaluates the level of difficulty in ranking a search query among the top 10 results. Higher scores indicate tougher promotion efforts." /></>,
      formatter: (el, item) => item?.status == 1 ? item?.keyword_difficulty : "Updating",
    },
  ];

  if (date_column) {
    {
      Object.values(date_column).map((values, index) => {
        columns.push({
          id: 5,
          dataField: `day_${index + 1}.ranking`,
          text: moment(values).format("DD MMM"),
          sort: true,
          sortFunc: ((a, b, order) => {
            if (a == 0 || a == undefined) return 1;
            if (b == 0 || b == undefined) return -1;
            if (order == 'asc') {
              return a - b;
            } else {
              return b - a;
            }
          }),
          formatter: (_, item) => {
            var daykey = item[`day_${index + 1}`]
            if (daykey) {
              return (
                <div className="d-flex align-items-center" key={index}>
                  {item?.is_updated == 1 || daykey?.is_updated == 1 ? <>
                    {daykey?.ranking == 0 && daykey?.upDownRanking < 0 ? <>
                      {daykey?.ranking == 0 ? "-" : <span>{parseInt(daykey?.ranking)}</span>}
                    </>
                      :
                      daykey?.upDownRanking > 0 ?
                        <span>{parseInt(daykey?.ranking)}</span> :
                        daykey?.ranking == 0 && daykey?.upDownRanking == 0 ? '-' :
                          <span>{parseInt(daykey?.ranking)}</span>
                    }
                    {daykey?.google_map_ranking ? (
                      <span className="mx-1">
                        <img src={map_ranking} alt="Local Lack" />{" "}
                        {daykey?.google_map_ranking ?? ""}
                      </span>
                    ) : (
                      ""
                    )}
                    {daykey?.upDownRanking ? (
                      <>
                        {daykey?.upDownRanking >= 1 ? (
                          <span className="text-success">
                            <i className="ri-arrow-up-s-fill font-size-14"></i>
                            {daykey?.upDownRanking}
                          </span>
                        ) : (
                          <span className="text-danger">
                            <i className="ri-arrow-down-s-fill font-size-14"></i>
                            {Math.abs(daykey?.upDownRanking)}
                          </span>
                        )}
                      </>
                    ) : (
                      ""
                    )}
                  </> : 'Updating'}
                </div>
              );
            } else {
              return '-'
            }
          },
        })
      })
    }
  }

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (keywordPosition && keywordPosition?.length > 0) {
        setKeywordPosition([...keywordPosition, row]);
        setSelected([...selected, row?.keyword])
      } else {
        setSelected([row?.keyword])
        setKeywordPosition([row]);
      }
      if (!selectkeywords.includes(row?.keyword)) {
        setSelectkeywords([...selectkeywords, row?.keyword])
        setSelectkeywordsId([...selectkeywordsId, row?.id])
      }
    } else {
      setSelectkeywordsId(selectkeywordsId.filter((j) => j != row.id))
      setSelectkeywords(selectkeywords.filter((j) => j != row.keyword));
      setKeywordPosition(keywordPosition.filter((x) => x.id !== row.id));
      setSelected(selected.filter((x) => x !== row.keyword))
    }
  };

  const handleOnSelectAll = (isSelected, rows) => {
    const ids = data?.filter(row => row?.is_updated == 1 && row?.status == 1);
    if (isSelected && ids?.length > 0) {
      const list = ids?.map((el) => el?.keyword)
      setSelected(list)
      setKeywordPosition(ids);
      setSelectkeywords(ids?.map((el) => el?.keyword))
      setSelectkeywordsId(ids?.map((el) => el?.id));
    } else {
      setSelected([]);
      setKeywordPosition([]);
      setSelectkeywords([]);
      setSelectkeywordsId([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };
  const rowStyle = (row) => {
    if (row?.is_updated == 0 || row?.status == 0) {
      return { backgroundColor: 'gray', color: '#999999', cursor: 'no-drop', };
    }
    return {};
  };
  const rowClasses = (row, rowIndex) => {
    if (row?.is_updated == 0 || row?.status == 0) {
      return 'disabled-row';
    }
    return '';
  };
  const rowEvents = {
    onMouseEnter: (e, row) => {
      if (row?.is_updated == 0 || row?.status == 0) {
        e.target.setAttribute('title', 'Processing');
      }
    }
  };

  const tableId = 'list';
  const { pagination } = TablePagination(data, tableId, 50);
  if (date_column) {
    return (
      <>
        <CustomTable
          bootstrap4
          keyField="keyword"
          data={data || []}
          columns={columns?.sort((a, b) => a.id - b.id)}
          selectRow={selectRow}
          pagination={getPagination(data, pagination)}
          rowStyle={rowStyle}
          rowEvents={rowEvents}
          rowClasses={rowClasses}
          loading={loading}
        />
      </>
    );
  }
  return <></>
};

export default KeywordPositionList;
