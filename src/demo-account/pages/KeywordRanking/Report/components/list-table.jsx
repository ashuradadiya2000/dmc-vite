import React, { useState } from "react";
import CustomTable from "../../../../../components/table";
import { OverlayTrigger, Popover, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import map_ranking from "../../../../../assets/images/icons/local_pack.png";
import { formatCash, isArrayValid } from "../../../../../helper";
import moment from "moment";
import SerpIcons from "../../../../../components/serp-icon";
import ToolTipCustom from "../../../../../components/tooltip";
import TablePagination from "../../../../../components/table/table-pagination";
import { serpIconList } from "../../../../../components/serp-icon/serpicons";

const ListTable = ({ data, date_column, setKeywordPosition, selectkeywords, setSelectkeywords, loading }) => {
  const [selected, setSelected] = useState([]);
  const [selectkeywordsId, setSelectkeywordsId] = useState([]);

  const showSerphandle = (e) => {
    if (e.currentTarget.parentNode.getAttribute('show') === 'true') {
      e.currentTarget.parentNode.setAttribute('show', false);
    } else {
      const classes = document.querySelectorAll('.serp-icon');
      classes.forEach((element) => {
        element.removeAttribute('show');
      });
      e.stopPropagation();
      e.currentTarget.parentNode.setAttribute('show', true);
    }
  };
  const getDateFirstKey = () => {
    const yesterday = moment().subtract(1, 'days').format("DD MMM");

    return yesterday;
  };


  const getDateLastKey = () => {
    const today = moment().format("DD MMM");

    return today;
  };

  const columns = [
    {
      id: 1,
      dataField: "keyword",
      text: <>Keyword <ToolTipCustom values="Here are the search queries that led to user views. uncover the most effective keywords to optimize your content and drive more traffic to your website.  " /></>,
      sort: true,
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
      id: 2,
      dataField: "is_updated",
      text: (
        <>
          SERP Feature
          <ToolTipCustom values="It refers to the special boxes and elements, like Maps, Images, AMP, Reviews, etc., that make your website stand out on Google's search engine results page(SERP)." />
        </>
      ),
      formatter: (_, item) => {
        return (
          <div className="serp-icon">
            {item?.is_updated == 1 ? (
              <>
                {item?.green && Object.keys(item.green).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 1 ? true : false }/>
                ))}
                {item?.grey && Object.keys(item.grey).map((keyName, i) => (
                  <SerpIcons name={keyName} image={serpIconList[keyName]} enable={item[keyName] == 0 ? false : true}/>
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
      text: <>Search Vol. <ToolTipCustom values="Get the average monthly search volume for a specific keyword. This data is abtained from Google Keyword Planner, ensuring accuracy and reliability in understanding keyword popularity." /></>,
      formatter: (_, item) => {
        return (
          <>
            {item?.is_updated == 1 ? (formatCash(item?.search_volume)) : "Updating"}
          </>
        )
      }
    },
    {
      id: 4,
      dataField: "day_1",
      text: getDateFirstKey(),
      sort: true,
      formatter: (_, item) => (
        item?.is_updated === 1 ? (
          <span>
            {item?.day_1.ranking === 0 ? '-' : item?.day_1.ranking}
            <span style={{ marginLeft: '5px', marginRight: "5px" }}>
              {item?.day_1.google_map_ranking !== 0 && item?.day_1.google_map_ranking !== null && (
                <>
                  <SerpIcons
                    name="google_map_ranking" // Assuming this is the key name for the icon
                    image={serpIconList["map_ranking"]} // Use the correct key for the image
                    enable={item?.day_1.google_map_ranking === 1} // Adjust the condition as necessary
                  />
                  {/* Display the google_map_ranking value */}
                  <span>{item?.day_1.google_map_ranking}</span>
                </>
              )}
            </span>
            {item.day_1.upDownRanking > 0 ? (
              <>
                <i className="ri-arrow-up-s-fill is_success"></i>
                {Math.abs(item?.day_1.upDownRanking)}
              </>
            ) : (
              item.day_1.upDownRanking < 0 ? (
                <>
                  <i className="ri-arrow-down-s-fill is_danger"></i>
                  {Math.abs(item?.day_1.upDownRanking)}
                </>
              ) : null
            )}
          </span>
        ) : (
          "Updating"
        )
      ),
    },
    {
      id: 5,
      dataField: "day_2",
      text: getDateLastKey(),
      sort: true,
      formatter: (_, item) => (
        item?.is_updated === 1 || item?.status === 1 ? (
          <span>
            {/* Show '-' if ranking is 0, otherwise show the ranking value */}
            {item?.day_2.ranking === 0 ? '-' : item?.day_2.ranking}
            <span style={{ marginLeft: '5px', marginRight: "5px" }}>
              {item?.day_2.google_map_ranking !== 0 && item?.day_2.google_map_ranking !== null && (
                <>
                  <SerpIcons
                    name="google_map_ranking" // Assuming this is the key name for the icon
                    image={serpIconList["map_ranking"]} // Use the correct key for the image
                    enable={item?.day_2.google_map_ranking === 1} // Adjust the condition as necessary
                  />
                  <span>{item?.day_2.google_map_ranking}</span>
                </>
              )}
            </span>
            {item.day_2.upDownRanking > 0 ? (
              <>
                <i className="ri-arrow-up-s-fill is_success"></i>
                {Math.abs(item?.day_2.upDownRanking)}
              </>
            ) : (
              item.day_2.upDownRanking < 0 ? (
                <>
                  <i className="ri-arrow-down-s-fill is_danger"></i>
                  {Math.abs(item?.day_2.upDownRanking)}
                </>
              ) : null
            )}
          </span>
        ) : (
          "Updating"
        )
      ),
    },
    {
      id: 6,
      dataField: "href",
      text: <>URL <ToolTipCustom values="Track how your site appears in search results. The number on the right shows the frequency of URL changes in search ranking. When you see a blue icon next to a site, it means that the search results led you to that specific URL. On the other hand, if you come across a grey icon, it signifies that the site was not found in the search results. Lastly, if you encounter a red icon, it means that the site appreared in the search engine results page (SERP), but not with the exact URL matching your specified target link for this particular keyword." /></>,
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return item?.href === "None" ? (
          " - "
        ) : item?.is_updated === 1 ? (
          <>
            <span onClick={(e) => e.stopPropagation()}>
              {item?.href_tool_tip.length > 0 ? (
                <OverlayTrigger
                  trigger={["focus"]}
                  rootClose
                  overlay={
                    <Popover id="popover-contained">
                      <Popover.Body>
                        <p className="mb-2">Url Changes History</p>
                        {isArrayValid(item?.href_tool_tip).map((el, i) => {
                          return (
                            <div key={i} className="url-list">
                              <span>{moment(el?.date).format("MMM-DD YYYY")}</span> {/* Format the date here */}
                              <span className="blue">{el?.href}</span>
                            </div>
                          );
                        })}
                      </Popover.Body>
                    </Popover>
                  }
                >
                  <button type="button" className="href-link">
                    <i className="ri-link font-size-16"></i>
                  </button>
                </OverlayTrigger>
              ) : (
                <span className="href-link text-dark"><i className="ri-link font-size-16"></i></span>
              )}
              {item?.href_tool_tip?.length > 1 ? <><span className="link-count">{item?.href_tool_tip?.length}</span></> : ""}
            </span>
          </>
        ) : (
          "Updating"
        );
      }

    },
  ];

  if (date_column) {
    Object.values(date_column).forEach((values, index) => {
      columns.push({
        id: 5,
        dataField: `day_${index + 1}.ranking`,
        text: moment(values).format("DD MMM"),
        sort: true,
        sortFunc: (a, b, order) => {
          if (a === 0 || a === undefined) return 1;
          if (b === 0 || b === undefined) return -1;
          return order === 'asc' ? a - b : b - a;
        },
        formatter: (_, item) => {
          const daykey = item[`day_${index + 1}`];
          if (daykey) {
            return (
              <div className="d-flex align-items-center" key={index}>
                {item?.is_updated === 1 || daykey?.is_updated === 1 ? (
                  <>
                    {daykey?.ranking === 0 && daykey?.upDownRanking < 0 ? (
                      <>
                        {daykey?.ranking === 0 ? "-" : <span>{parseInt(daykey?.ranking)}</span>}
                      </>
                    ) :
                      daykey?.upDownRanking > 0 ?
                        <span>{parseInt(daykey?.ranking)}</span> :
                        daykey?.ranking === 0 && daykey?.upDownRanking === 0 ? '-' :
                          <span>{parseInt(daykey?.ranking)}</span>
                    }
                    {daykey?.google_map_ranking ? (
                      <span className="mx-1">
                        <img src={map_ranking} alt="Local Pack" />{" "}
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
                  </>
                ) : 'Updating'}
              </div>
            );
          } else {
            return '-';
          }
        },
      });
    });
  }

  const handleOnSelect = (row, isSelect) => {
    setKeywordPosition(prev => {
      if (isSelect) {
        if (prev && prev.length > 0) {
          return [...prev, row];
        }
        return [row];
      } else {
        return prev.filter(x => x.id !== row.id);
      }
    });

    setSelected(prev => {
      if (isSelect) {
        return [...prev, row?.keyword];
      }
      return prev.filter(x => x !== row.keyword);
    });

    if (isSelect) {
      if (!selectkeywords.includes(row?.keyword)) {
        setSelectkeywords(prev => [...prev, row?.keyword]);
        setSelectkeywordsId(prev => [...prev, row?.id]);
      }
    } else {
      setSelectkeywords(prev => prev.filter(j => j !== row.keyword));
      setSelectkeywordsId(prev => prev.filter(j => j !== row.id));
    }
  };

  const handleOnSelectAll = (isSelected) => {
    if (isSelected) {
      const list = data?.map(el => el.keyword);
      setSelected(list);
      setKeywordPosition(data);
      setSelectkeywords(list);
      setSelectkeywordsId(data?.map(el => el.id));
    } else {
      setSelected([]);
      setKeywordPosition([]);
      setSelectkeywords([]);
      setSelectkeywordsId([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };


  const rowStyle = (row) => {
    if (row?.is_updated === 0 || row?.status === 0) {
      return { backgroundColor: 'gray', color: '#999999', cursor: 'no-drop' };
    }
    return {};
  };

  const rowClasses = (row) => {
    if (row?.is_updated === 0 || row?.status === 0) {
      return 'disabled-row';
    }
    return '';
  };

  const rowEvents = {
    onMouseEnter: (e, row) => {
      if (row?.is_updated === 0 || row?.status === 0) {
        e.target.setAttribute('title', 'Processing');
      }
    }
  };

  const tableId = 'list';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <CustomTable
      bootstrap4
      keyField="keyword"
      data={data || []}
      columns={columns.sort((a, b) => a.id - b.id)}
      selectRow={selectRow}
      pagination={pagination}
      rowStyle={rowStyle}
      rowEvents={rowEvents}
      rowClasses={rowClasses}
      loading={loading}
    />
  );
};

export default ListTable;
