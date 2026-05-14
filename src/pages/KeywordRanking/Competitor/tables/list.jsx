import React, { useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import map_ranking from "../../../../assets/images/icons/local_pack.png";
import CustomTable from "../../../../components/table";
import { formatCash, getFaviconUrl, getPagination } from "../../../../helper";
import ToolTipCustom from "../../../../components/tooltip";
import TablePagination from "../../../../components/table/table-pagination";

const CompetitorListTable = ({ data, date_column, setKeywordPosition, keywordPosition, selectkeywords, setSelectkeywords, setCheckedAll, loading }) => {
  const [selected, setSelected] = useState([]);

  const columns = [
    {
      id: 1,
      dataField: "keyword",
      text: <>Keyword <ToolTipCustom values="Discover the search queries that led to user views, helping you optimize your content and increase visibility." /></>,
      sort: true,
      classes: 'highlight-title',
      formatter: (_, item) => {
        return (
          <>
            <span className="title-text">{item?.keyword}</span>
            {/* {item?.tag ? <><span className="tags-item ms-1" style={{ backgroundColor: item?.tag_code }}>{item?.tag ?? 0}</span></> : ''} */}
          </>
        )
      }
    },
    {
      id: 3,
      dataField: "search_volume",
      text: <>Search Vol. <ToolTipCustom values="Get the average monthly search volume for your keywords with precision, using reliable data sourced from Google Keyword Planner." /></>,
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
      formatter: (_, item) => {
        return (
          <>
            {item?.status == 1 ? (formatCash(item?.search_volume)) : "Updating"}
          </>
        )
      }
    },
    {
      id: 4,
      dataField: "keyword_difficulty",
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
      text: <>Difficulties <ToolTipCustom values="Keyword Difficulty measures the level of effort required to rank a search query in the top 10. A higher score indicates greater difficulty in achieving successful promotion. Our scoring system takes into account the quality of the top 10 organic search results as well as their link profiles." /></>,
      formatter: (el, item) =>
        item?.status == 1 ? item?.keyword_difficulty : "Updating",
    },
  ];

  if (date_column) {
    {
      Object.values(date_column).map((values, index) => {
        columns.push({
          id: 2,
          dataField: `com_url_${index + 1}.ranking`,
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
          formatter: (_, item) => {
            var daykey = item[`com_url_${index + 1}`]
            if (daykey) {
              return (
                <div className="d-flex align-items-center" key={index}>
                  {item?.is_updated == 1 ? <>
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
      }
    } else {
      setSelectkeywords(selectkeywords.filter((j) => j != row.keyword))
      setKeywordPosition(keywordPosition.filter((x) => x.id !== row.id));
      setSelected(selected.filter((x) => x !== row.keyword))
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    if (isSelect && ids?.length > 0) {
      const list = data.map((el) => el?.keyword)
      setSelected(list)
      setKeywordPosition(ids);
      setSelectkeywords(ids?.map((el) => el?.keyword))
    } else {
      setSelected([])
      setKeywordPosition([]);
      setSelectkeywords([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  const tableId = 'com_list';
  const { pagination } = TablePagination(data, tableId, 50);
  if (date_column) {
    return (
      <>
        <CustomTable
          bootstrap4
          keyField="keyword"
          data={data || []}
          columns={columns.sort((a, b) => a.id - b.id)}
          selectRow={selectRow}
          pagination={getPagination(data, pagination)}
          loading={loading}
        />
      </>
    );
  }
  return <></>
};

export default CompetitorListTable;
