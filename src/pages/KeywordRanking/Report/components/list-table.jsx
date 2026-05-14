import React, { useState } from "react";
import CustomTable from "../../../../components/table";
import { formatCash, getPagination } from "../../../../helper";
import { OverlayTrigger, Popover } from "react-bootstrap";
import { Link } from "react-router-dom";
import Local_pack from "../../../../assets/images/icons/local_pack.png";
import moment from "moment";
import SerpIcons from "../../../../components/serp-icon";
import ToolTipCustom from "../../../../components/tooltip";
import TablePagination from "../../../../components/table/table-pagination";
import { serpIconList } from "../../../../components/serp-icon/serpicons";
import { useSelector } from "react-redux";

const ListTable = ({ data, date_column, loading, setSelectkeywords, selectkeywords, keywordPosition, setKeywordPosition, setCheckedAll }) => {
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
      text: <>Keyword <ToolTipCustom values="Here are the search queries that led to user views. Uncover the most effective keywords to optimize your content and drive more traffic to your website." /></>,
      sort: true,
      classes: 'highlight-title',
      formatter: (_, item) => {
        return (
          <>
            <span className="title-text">{item?.keyword}</span>
          </>
        )
      }
    },
    {
      id: 2,
      dataField: "is_updated",
      text: <>SERP Feature <ToolTipCustom values={selectedLocation?.search_engine === 1 || selectedLocation?.search_engine === 2 ? "The SERP feature is not functioning at the moment. Stay tuned for updates." : "It refers to the special boxes and elements, like Maps, Images, AMP, Reviews, etc., that make your website stand out on Google's search engine results page (SERP)."} /></>,
      formatter: (_, item) => {
        return (
          <div className="serp-icon">
            {item?.is_updated == 1 ? (
              <>
                {item?.green && Object.keys(item.green).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 1 ? true : false} />
                ))}
                {item?.grey && Object.keys(item.grey).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 0 ? false : true} />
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
        );
      },
    },
    {
      id: 3,
      dataField: "search_volume",
      sort: true,
      text: <>Search Vol. <ToolTipCustom values="Get the average monthly search volume for a specific keyword. This data is obtained from Google Keyword Planner, ensuring accuracy and reliability in understanding keyword popularity." /></>,
      formatter: (_, item) => {
        return (
          <>
            {item?.is_updated == 1 ? (formatCash(item?.search_volume)) : "Updating"}
          </>
        )
      }
    },
    {
      id: 5,
      dataField: "href",
      text: <>URL <ToolTipCustom values="Track how your site appears in search results. The number on the right shows the frequency of URL changes in search rankings. When you see a blue icon next to a site, it means that the search results led you to that specific URL. On the other hand, if you come across a grey icon, it signifies that the site was not found in the search results. Lastly, if you encounter a red icon, it means that the site appeared in the search engine results page (SERP), but not with the exact URL matching your specified target link for this particular keyword." /></>,
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return item?.href == "None" ? (
          " - "
        ) : item?.is_updated == 1 ? (
          <>
            <span onClick={(e) => e.stopPropagation()}>
              {item?.href_tool_tip.length > 0 ?
                <OverlayTrigger
                  trigger={['focus']}
                  rootClose
                  overlay={
                    <Popover id="popover-contained">
                      <Popover.Body>
                        <p className="mb-2">Url Changes History</p>
                        {item?.href_tool_tip && item?.href_tool_tip?.length > 0
                          && item?.href_tool_tip.map((el, i) => {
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
                  <button type="button" className="href-link">
                    <i className="ri-link font-size-16"></i>
                  </button>
                </OverlayTrigger> : <span className="href-link text-dark"><i className="ri-link font-size-16"></i></span>}
            </span>
          </>
        ) : (
          "Updating"
        );
      },
    },
  ];

  if (date_column) {
    {
      Object.values(date_column).map((values, index) => {
        columns.push({
          id: 4,
          dataField: `day_${index + 1}.ranking`,
          text: moment(values).format("DD MMM"),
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
            var daykey = item[`day_${index + 1}`]
            if (daykey) {
              return (
                <div className="d-flex align-items-center" key={index}>
                  {item?.is_updated == 1 ? <>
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

  const tableId = 'report';
  const { pagination } = TablePagination(data, tableId, 50);

  if (date_column) {
    return (
      <>
        <CustomTable
          bootstrap4
          keyField="keyword"
          data={data || []}
          selectRow={selectRow}
          columns={columns.sort((a, b) => a.id - b.id)}
          pagination={getPagination(data, pagination)}
          loading={loading}
        />
      </>
    );
  } return <></>
};

export default ListTable;
