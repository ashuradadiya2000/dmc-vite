import React, { useState } from "react";
import Local_pack from "../../../../assets/images/icons/local_pack.png";
import CustomTable from "../../../../components/table";
import { formatCash, getFaviconUrl, getPagination,} from "../../../../helper";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import ToolTipCustom from "../../../../components/tooltip";
import TablePagination from "../../../../components/table/table-pagination";

const KeywordPositionTag = ({ data, date_column, setKeywordPosition, keywordPosition, selectkeywords, setSelectkeywords, setCheckedAll, loading }) => {
  const [selected, setSelected] = useState([]);
  const columns = [
    {
      id: 1,
      dataField: "group",
      text: "Tags",
      sort: true,
      classes: 'highlight-title',
      formatter: (_, item) => {
        return <div className="highlight-name">
          <i className="ri-price-tag-3-fill" style={{ color: item?.tag_code }}></i>
          <span>{item?.group}</span>
          <div className="group-count">{item?.item?.length}</div>
        </div>;
      }
    },
    {
      id: 2,
      dataField: "search_volume",
      text: <>Search Vol. <ToolTipCustom values="Get the average monthly search volume for your keywords with precision, using reliable data sourced from Google Keyword Planner." /></>,
      formatter: (_, item) =>
        (formatCash(item?.item?.reduce((acc, cur) => acc + (cur.search_volume ?? 0), 0))),
    },
    {
      id: 3,
      dataField: "tag",
      text: "Tags",
      formatter: (_, item) => {
        return (
          <>-</>
        )
      }
    },
    {
      id: 4,
      dataField: "keyword_difficulty",
      text: <>Difficulties <ToolTipCustom values="Keyword Difficulty measures the level of effort required to rank a search query in the top 10. A higher score indicates greater difficulty in achieving successful promotion. Our scoring system takes into account the quality of the top 10 organic search results as well as their link profiles." /></>,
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
          headerClasses: 'highlight-url',
          text: <>
            <OverlayTrigger
              key="url"
              overlay={
                <Tooltip className="url-tooltip" id="url">{values}</Tooltip>
              }
            >
              <span className="url-header"><img src={getFaviconUrl(values)} title={values} className="me-2" />{values}</span>
            </OverlayTrigger>
          </>,
          sort: true,
          sortFunc: ((a, b, order) => {
            if (a == 0 || a == undefined) return 1;
            if (b == 0 || b == undefined) return -1;
            if (order == 'desc') {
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
  const handleSelectChild = (e, name, ele, row) => {
    const isExistGroup = keywordPosition?.find((el) => el.group == row.group)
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
        if (item.group == row.group) {
          var obj = { ...item, item: [] }
          for (const sub of item.item) {
            if (sub.keyword != ele.keyword) {
              obj['item'].push(sub)
            }
          }
          tempArr.push(obj)
        }
      }
      const fillterremoved = tempArr.filter((items) => items.item.length > 0)
      setKeywordPosition(fillterremoved)
    }
    if (e?.target?.checked) {
      if (!selectkeywords.includes(name)) {
        setSelectkeywords([...selectkeywords, name])
      }
    } else {
      setSelectkeywords(selectkeywords?.filter((el) => el != name))
    }
  }

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          <tbody>
            {row.item &&
              row.item.length > 0 &&
              row.item.map((el, i) => {
                return (
                  <tr key={i}>
                    <td className="expand-cell" width="30"></td>
                    <td className="selection-cell" width="30">
                      <input type="checkbox"
                        value={el.keyword}
                        checked={selectkeywords.includes(el.keyword)}
                        onChange={(e) => handleSelectChild(e, el?.keyword, el, row)} />
                    </td>
                    <td className="white-space keyword-title"><span>{el?.keyword}</span></td>
                    <td>{el?.status == 1 ? (formatCash(el?.search_volume)) ?? 0 : "Updating"}</td>
                    <td>
                      {el?.is_updated == 1 ? (el?.tag ? <span className="tags-item" style={{ backgroundColor: el.tag_code }}>{el?.tag ?? 0}</span> : "-") : ("Updating")}
                    </td>
                    <td>
                      {el?.status == 1 ? el?.keyword_difficulty ?? 0 : "Updating"}
                    </td>
                    {Object.values(date_column).map((values, index) => {
                      var daykey = el[`com_url_${index + 1}`]
                      if (daykey) {
                        return (
                          <td key={index}>
                            <div className="d-flex align-items-center">
                              {el?.is_updated == 1 ? <>
                                {daykey?.ranking == 0 && daykey?.upDownRanking < 0 ? <>
                                  <span>{parseInt(daykey?.ranking)}</span>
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

  const handleOnSelect = (row, isSelect) => {
    var keywordsArr = [];
    if (isSelect) {
      if (row?.item && row?.item?.length > 0) {
        for (const item of row?.item) {
          keywordsArr.push(item.keyword)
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
    } else {
      const { item } = row;
      let firstArray = [...selectkeywords];
      let secondArray = [...item]
      var arr = firstArray.filter((el) => {
        return !secondArray.find((ele) => {
          return ele.keyword == el;
        })
      });
      setSelectkeywords(arr)
      setKeywordPosition(keywordPosition.filter((x) => x.id !== row.id));
      setSelected(selected?.filter((x) => x !== row.group))
    }
  };
  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    var tempArr = [];
    if (isSelect) {
      for (const item of rows) {
        if (item && item?.item?.length > 0) {
          for (const obj of item.item) {
            tempArr.push(obj.keyword)
          }
        }
      }
    } else {
      tempArr = []
    }
    setSelectkeywords(tempArr)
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

  const tableId = 'com_tag';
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

export default KeywordPositionTag;
