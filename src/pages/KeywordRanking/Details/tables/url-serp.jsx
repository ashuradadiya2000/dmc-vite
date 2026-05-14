import React, { useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import Local_pack from "../../../../assets/images/icons/local_pack.png";
import Folder_link from "../../../../assets/images/folder-link.png";
import moment from "moment";
import { Link } from "react-router-dom";
import Popover from "react-bootstrap/Popover";
import CustomTable from "../../../../components/table";
import SerpIcons from "../../../../components/serp-icon";
import SerpFeature from "../../../../components/serp-icon/serp-feature";
import { formatCash, getPagination } from "../../../../helper";
import ToolTipCustom from "../../../../components/tooltip";
import TablePagination from "../../../../components/table/table-pagination";
import { serpIconList } from "../../../../components/serp-icon/serpicons";
import { useSelector } from "react-redux";

const KeywordPositionUrlSerp = ({ data, date_column, setKeywordPosition, keywordPosition, selectkeywords, setSelectkeywords, setCheckedAll, loading, setSelectkeywordsId, selectkeywordsId }) => {
  const [selected, setSelected] = useState([]);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);

  const showSerphandle = (e) => {
    if (e.currentTarget.parentNode.getAttribute('show') === 'true') {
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
      dataField: "group",
      text: "URL in SERP",
      sort: true,
      classes: 'highlight-title',
      formatter: (_, item) => {
        return <div className="highlight-name">
          <img src={Folder_link} style={{ width: '18px', marginRight: '8px' }} alt={item?.group} />
          <span className="font-size-12">{item?.group}</span>
          <div className="group-count">{item?.item?.length}</div>
        </div>;
      }
    },
    {
      id: 2,
      dataField: "is_updated",
      text: <>SERP Feature <ToolTipCustom values={selectedLocation?.search_engine === 1 || selectedLocation?.search_engine === 2 ? "The SERP feature is not functioning at the moment. Stay tuned for updates." : "SERP features are special elements that appear in search engine results pages, providing users with quick and relevant information."} /></>,
      classes: 'serp-title',
      formatter: (_, item, id) => {
        return (
          <>
            <SerpFeature item={item} id={id} />
          </>
        );
      },
    },
    {
      id: 3,
      dataField: "search_volume",
      text: <>Search Vol. <ToolTipCustom values="The monthly average number of searches for this keyword, based on data from Google Keyword Planner." /></>,
      formatter: (_, item) =>
        (formatCash(item?.item?.reduce((acc, cur) => acc + (cur.search_volume ?? 0), 0))),
    },
    {
      id: 4,
      dataField: "tag",
      text: "Tags",
      formatter: (_, item) => {
        return (
          <>-</>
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
      formatter: (_, item) => {
        return (
          <>-</>
        )
      },
    },
    {
      id: 7,
      dataField: "created_at",
      text: "Add Date",
      width: 70,
      sort: true,
      formatter: (_, item) => {
        const arrStrings = item?.item?.map((el) => el.created_at);
        const arrDates = arrStrings?.map(str => new Date(str));
        const min = arrDates && new Date(Math.max(...arrDates));
        return (
          <>
            <span>{min && moment(min).format("DD MMM YYYY")} </span>
          </>
        )
      }
    },
    {
      id: 8,
      dataField: "search_date",
      text: "Last Update",
      sort: true,
      formatter: (_, item) => {
        const arrStrings = item?.item?.map((el) => el.search_date);
        const arrDates = arrStrings?.map(str => new Date(str));
        const min = arrDates && new Date(Math.max(...arrDates));
        return (
          <>
            <span>{min && moment(min).format("DD MMM YYYY")} </span>
          </>
        )
      }
    },
    {
      id: 9,
      dataField: "keyword_difficulty",
      text: <>Difficulties <ToolTipCustom values="This evaluates the level of difficulty in ranking a search query among the top 10 results. Higher scores indicate tougher promotion efforts." /></>,
      formatter: (_, item) =>
        item?.item?.reduce((acc, cur) => acc + (parseFloat(cur.keyword_difficulty ?? 0)), 0),
    },
  ];

  if (date_column) {
    {
      Object.values(date_column).map((values, index) => {
        columns.push({
          id: 5,
          dataField: `upAndDown.positiveCount${index + 1}`,
          text: moment(values).format("DD MMM"),
          sort: true,
          sortFunc: ((a, b, order) => {
            if (a === 0 || a === undefined) return 1;
            if (b === 0 || b === undefined) return -1;
            if (order === 'desc') {
              return a - b;
            } else {
              return b - a;
            }
          }),
          formatter: (item, sec) => {
            const secitem = sec['upAndDown']?.[`negativeCount${index + 1}`]
            return (
              <div key={index}>
                {item > -1 ? (<>
                  <span className="text-success">
                    <i className="ri-arrow-up-s-fill font-size-14"></i>
                    {item}
                  </span>
                  <span className="text-danger ms-1">
                    <i className="ri-arrow-down-s-fill font-size-14"></i>
                    {secitem}
                  </span>
                </>) : "Updating"}
              </div>
            );
          },
        })
      })
    }
  }

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          <tbody>
            {row?.item &&
              row?.item?.length > 0 &&
              row?.item?.map((el, i) => {
                return (
                  <tr key={i} className={el?.is_updated == 0 || el?.status == 0 ? 'disabled-row' : ''}>
                    <td className="expand-cell" width="30"></td>
                    <td className="selection-cell" width="30">
                      <input type="checkbox"
                        // value={el.keyword}
                        disabled={el?.is_updated == 0 || el?.status == 0}
                        checked={selectkeywords?.includes(el.keyword)}
                        onChange={(e) => handleSelectChild(e, el?.keyword, el, row, el?.id)} />
                    </td>
                    <td className="white-space keyword-title">
                      <OverlayTrigger
                        key="tooltip"
                        overlay={<Tooltip className="url-tooltip" id="tooltip">{el?.keyword}</Tooltip>}
                      >
                        <span>{el?.keyword}</span>
                      </OverlayTrigger>
                    </td>
                    <td className="serp-title">
                      <div className="serp-icon">
                        {el?.is_updated == 1 || el?.status == 1 ? (
                          <>
                            {el?.green && Object.keys(el.green).map((keyName, i) => (
                              <SerpIcons name={keyName} image={serpIconList[keyName]} enable={el[keyName] == 1 ? true : false} />
                            ))}
                            {el?.grey && Object.keys(el.grey).map((keyName, i) => (
                              <SerpIcons name={keyName} image={serpIconList[keyName]} enable={el[keyName] == 0 ? false : true} />
                            ))}
                            <button
                              onClick={showSerphandle}
                              className="more-btn">
                              <i className="ri-more-line"></i>
                            </button>
                          </>
                        ) : (
                          "Updating"
                        )}
                      </div>
                    </td>
                    <td>{el?.status == 1 ? (formatCash(el?.search_volume)) ?? 0 : "Updating"}</td>
                    <td>
                      {el?.is_updated == 1 ? (el?.tag ? <span className="tags-item" style={{ backgroundColor: el.tag_code }}>{el?.tag ?? 0}</span> : "-") : ("Updating")}
                    </td>
                    {Object.values(date_column).map((values, index) => {
                      var daykey = el[`day_${index + 1}`]
                      if (daykey) {
                        return (
                          <td key={index}>
                            <div className="d-flex align-items-center">
                              {el?.is_updated == 1 || daykey?.is_updated == 1 ? <>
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
                                    <img src={Local_pack} alt="Local Lack" />{" "}
                                    {el?.google_map_ranking ?? ""}
                                  </span>
                                ) : (
                                  ""
                                )}
                                {daykey?.ranking && daykey?.upDownRanking ? (
                                  <>
                                    {daykey?.upDownRanking >= 1 ? (
                                      <span className="text-success">
                                        <i className="ri-arrow-up-s-fill font-size-14"></i>
                                        {daykey?.upDownRanking}
                                      </span>
                                    ) : (
                                      <span className="text-danger">
                                        <i className="ri-arrow-down-s-fill font-size-14"></i>
                                        {Math.abs(daykey?.upDownRanking)}{" "}
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  ""
                                )}</> : 'Updating'}
                            </div>
                          </td>
                        );
                      } else {
                        return <td>-</td>
                      }
                    })}
                    <td>
                      {el?.href == "None" ? (
                        " - "
                      ) : el?.is_updated == 1 ? (
                        <>
                          <span onClick={(e) => e.stopPropagation()}>
                            {el?.href_tool_tip.length > 0 ?
                              <OverlayTrigger
                                trigger={['focus']}
                                rootClose={true}
                                overlay={
                                  <Popover id="popover-contained">
                                    <Popover.Body>
                                      <p className="mb-2">Url Changes History</p>
                                      {el.href_tool_tip && el.href_tool_tip.length > 0
                                        ? el.href_tool_tip.map((el, i) => {
                                          const newUrl = el?.href && new URL(el?.href);
                                          return (
                                            <div key={i} className="url-list">
                                              <span>{el?.date}</span>
                                              <Link to={newUrl?.origin} target="_blank">
                                                {el?.href}
                                              </Link>
                                            </div>
                                          );
                                        })
                                        : ""}
                                    </Popover.Body>
                                  </Popover>
                                }
                              >
                                <button type="button" className="href-link">
                                  <i className="ri-link font-size-16"></i>
                                </button>
                              </OverlayTrigger> : <span className="href-link text-dark"> <i className="ri-link font-size-16"></i> </span>}
                            {el?.href_tool_tip?.length > 1 ? <><span className="link-count">{el?.href_tool_tip?.length}</span></> : ""}
                          </span>
                        </>
                      ) : (
                        "Updating"
                      )}
                    </td>
                    <td>
                      {el?.created_at ? (<span> {moment(el?.created_at).format("DD MMM YYYY")} </span>) : "-"}
                    </td>
                    <td>
                      {el?.is_updated == 1 || el?.status == 1 ? (<span> {moment(el?.search_date).format("DD MMM YYYY")} </span>) : ("Updating")}
                    </td>
                    <td>
                      {el?.status == 1 ? el?.keyword_difficulty ?? 0 : "Updating"}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      );
    },
    showExpandColumn: true,
    expandHeaderColumnRenderer: () => "",
    expandColumnRenderer: ({ expanded }) => {
      if (expanded) {
        return <i className="ri-arrow-down-s-line"></i>;
      }
      return <i className="ri-arrow-right-s-line"></i>;
    },
  };

  const handleSelectChild = (e, name, ele, row, id) => {
    const isExistGroup = keywordPosition?.find((el) => el?.group === row?.group)
    if (e?.target?.checked) {
      if (!isExistGroup) {
        const obj = {
          ...row,
          item: [ele]
        };
        setKeywordPosition([obj])
      } else {
        const obj = { ...isExistGroup, item: [...isExistGroup.item, ele] }
        setKeywordPosition([obj])
      }
    } else {
      var tempArr = []
      for (const item of keywordPosition) {
        if (item?.group === row?.group) {
          var obj = { ...item, item: [] }
          for (const sub of item?.item) {
            if (sub?.keyword != ele?.keyword) {
              obj['item'].push(sub)
            }
          }
          tempArr.push(obj)
        }
      }
      const fillterremoved = tempArr.filter((items) => items.item?.length > 0)
      setKeywordPosition(fillterremoved)
    }
    if (e?.target?.checked) {
      if (!selectkeywords.includes(name)) {
        setSelectkeywords([...selectkeywords, name]);
        setSelectkeywordsId([...selectkeywordsId, id]);
      }
    } else {
      setSelectkeywords(selectkeywords?.filter((el) => el != name));
      setSelectkeywordsId(selectkeywordsId.filter((el) => el != id));
    }
  }

  const handleOnSelect = (row, isSelect) => {
    var keywordsArr = [];
    var keywordsArrId = [];
    if (isSelect) {
      if (row?.item && row?.item?.length > 0) {
        for (const item of row?.item) {
          keywordsArr?.push(item?.keyword)
        }
      }
      if (row?.item && row?.item?.length > 0) {
        for (const item of row?.item) {
          keywordsArrId?.push(item?.id)
        }
      }
      if (keywordPosition && keywordPosition?.length > 0) {
        setKeywordPosition([...keywordPosition, row]);
        setSelected([...selected, row?.group])
      } else {
        setSelected([row?.group])
        setKeywordPosition([row]);
      }
      setSelectkeywords([...selectkeywords, ...keywordsArr]);
      setSelectkeywordsId([...selectkeywordsId, ...keywordsArrId]);
    } else {
      const { item } = row;
      let firstArray = [...selectkeywords];
      let secondArray = [...item]
      var arr = firstArray.filter((el) => {
        return !secondArray.find((ele) => {
          return ele?.keyword == el;
        })
      });
      let firstArrayId = [...selectkeywordsId];
      var keywordIdarr = firstArrayId?.filter((el) => {
        return !secondArray.find((ele) => {
          return ele?.id === el;
        })
      });
      setSelectkeywords(arr);
      setSelectkeywordsId(keywordIdarr);
      setKeywordPosition(keywordPosition.filter((x) => x.id !== row?.id));
      setSelected(selected?.filter((x) => x !== row?.group))
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    var tempArr = [];
    if (isSelect) {
      for (const item of rows) {
        if (item && item?.item?.length > 0) {
          for (const obj of item?.item) {
            tempArr.push(obj?.keyword)
          }
        }
      }
    } else {
      tempArr = []
    }
    setSelectkeywords(tempArr);
    var tempArrId = [];
    if (isSelect) {
      for (const item of rows) {
        if (item && item?.item?.length > 0) {
          for (const obj of item?.item) {
            tempArrId.push(obj?.id)
          }
        }
      }
    } else {
      tempArrId = []
    }
    setSelectkeywordsId(tempArrId);
    if (isSelect) {
      const list = data?.map((el) => el?.group)
      setSelected(list)
      setKeywordPosition(ids);
    } else {
      setSelected([])
      setKeywordPosition([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    clickToExpand: true,
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  const tableId = 'url';
  const { pagination } = TablePagination(data, tableId, 50);
  if (date_column) {
    return (
      <>
        <CustomTable
          bootstrap4
          keyField="group"
          data={data || []}
          columns={columns.sort((a, b) => a.id - b.id)}
          expandRow={expandRow}
          selectRow={selectRow}
          classes="table-expandrow"
          pagination={getPagination(data, pagination)}
          loading={loading}
        />
      </>
    );
  }
  return <></>;
};

export default KeywordPositionUrlSerp;
