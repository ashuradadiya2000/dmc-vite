import React, { useState } from "react";
import CustomTable from "../../../components/table";
import ToolTipCustom from "../../../components/tooltip";
import { calculateSum, formatCash, formatMoney, getPagination } from "../../../helper";
import TablePagination from "../../../components/table/table-pagination";
import getSymbolFromCurrency from "currency-symbol-map";
import { countryCodeToCurrency } from "../../../components/country-list-data";
import CustomToggleList from "../../../components/table/custom-toggle-list";
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Dropdown } from "react-bootstrap";
import { IntentColors } from "../data";
import ExportResearchKeyword from "../../../components/export-research-keyword";
import { Link } from "react-router-dom";

const KeywordResearchInsight = ({ data, handleClose, loading, selectedLocation, handleShowProject, setSelectkeywords, selectkeywords, setCheckedAll, setKeywordPosition, keywordPosition, setKeywordAll, checkedAll, keywordAll }) => {
  const [selectedTab, setSelectedTab] = useState(data?.key ? data?.key : '');
  const [selectedTabData, setSelectedTabData] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const TotalVolume = selectedTabData?.length > 0 ? calculateSum(selectedTabData?.map(el => el?.avg_monthly_searches)) : calculateSum(data?.items?.map(el => el?.avg_monthly_searches));
  const currencyCode = countryCodeToCurrency[selectedLocation?.country_code];
  const tableId = 'keyword_insight';
  const { pagination } = TablePagination(selectedTabData?.length > 0 ? selectedTabData : data?.items, tableId, 10);
  const storedArrayList = localStorage.getItem(tableId);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: "keyword",
      text: <> Keyword <ToolTipCustom values="Get comprehensive analysis on keywords to improve your SEO strategy and boost your online visibility." /></>,
      sort: true,
      hidden: parsedArrayList?.keyword === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{item?.keyword}</span>
        )
      },
    },
    {
      dataField: "avg_monthly_searches",
      text: <>Avg. monthly searches <ToolTipCustom values="The search volume for a specific term, excluding related keywords. Updated every few months using Google data. This helps gauge search frequency and competition." /></>,
      sort: true,
      hidden: parsedArrayList?.avg_monthly_searches === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{formatCash(item?.avg_monthly_searches) ?? 0}</>
        )
      },
    },
    {
      dataField: "competition",
      text: <>Competition Level <ToolTipCustom values={`"Competition" shows how competitive ad placement is for a keyword, specific to the location and Search Network targeting options that you've selected. The level of competition—low, medium, or high— is determined by the number of advertisers bidding on each keyword relative to all keywords across Google. If we don't have enough data, you'll see a dash (-).`} /></>,
      sort: true,
      hidden: parsedArrayList?.competition === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        const colorBg = item?.competition === "LOW" ? 'bg-green' : item?.competition === "HIGH" ? "bg-red" : "bg-yellow"
        return (
          <>{item?.competition ? <span className={`badges-btn ${colorBg ? colorBg : ''}`}>{item?.competition}</span> : '-'}</>
        )
      },
    },
    {
      dataField: "competition_index",
      text: <>Competition Index <ToolTipCustom values="This measures the level of competition for a specific keyword or topic, helping you understand how difficult it might be to rank higher in search engine results." /></>,
      sort: true,
      hidden: parsedArrayList?.competition_index === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{item?.competition_index ?? 0}</>
        )
      },
    },
    {
      dataField: "top_of_page_bid_low",
      text: <>Top of bid (Low)</>,
      sort: true,
      hidden: parsedArrayList?.top_of_page_bid_low === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{item?.top_of_page_bid_low ? <>{getSymbolFromCurrency(currencyCode)} {item?.top_of_page_bid_low}</> : '-'}</>
        )
      },
    },
    {
      dataField: "top_of_page_bid_high",
      text: <>Top of bid (High)</>,
      sort: true,
      hidden: parsedArrayList?.top_of_page_bid_high === true ? true : false,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{item?.top_of_page_bid_high ? <>{getSymbolFromCurrency(currencyCode)} {item?.top_of_page_bid_high}</> : '-'}</>
        )
      },
    },
  ];

  const questionColumns = [
    {
      dataField: "keyword",
      text: <>Keyword <ToolTipCustom values="Get comprehensive analysis on keywords to improve your SEO strategy and boost your online visibility." /></>,
      sort: true,
      hidden: parsedArrayList?.keyword === true ? true : false,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{item?.keyword}</span>
        )
      },
    }
  ];

  const serpColumns = [
    {
      dataField: "keyword",
      text: <>URL</>,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}><Link to={item?.keyword} style={{ color: "#4180E5" }} target="_blank">{item?.keyword}</Link></span>
        )
      },
    },
  ];

  const defaultSorted = [
    {
      dataField: 'avg_monthly_searches',
      order: 'desc'
    }
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (keywordPosition && keywordPosition?.length > 0) {
        setKeywordPosition([...keywordPosition, row]);
      } else {
        setKeywordPosition([row]);
      }
      if (!selectkeywords?.includes(row?.keyword)) {
        setSelectkeywords([...selectkeywords, row?.keyword])
      }
    } else {
      setSelectkeywords(selectkeywords?.filter((j) => j !== row.keyword))
      setKeywordPosition(keywordPosition?.filter((x) => x.keyword !== row.keyword));
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    if (isSelect && ids?.length > 0) {
      const list = ids?.map((el) => el?.keyword)
      setSelectkeywords(list);
      setKeywordAll(ids);
    } else {
      setSelectkeywords([]);
      setKeywordAll([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    clickToExpand: true,
    selected: selectkeywords,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  const handleTab = (keyName) => {
    setSelectedTab(keyName);
    const intentData = data?.data[keyName];
    setSelectedTabData(intentData);
    setKeywordAll(intentData);
  }

  const columnsData = data?.key === 'question' ? questionColumns : data?.key === 'serp' ? serpColumns : columns
  return (
    <>

      <div className="card card-body insight-wrapper mb-0">
        <div className="title-block title-list-block">
          <h5 className="icons-title me-auto"><i className="ri-arrow-left-line" onClick={handleClose}></i>Keyword Insight</h5>
          {selectkeywords?.length > 0 ? <ExportResearchKeyword
            csvdata={keywordPosition}
            checkedAll={checkedAll}
            showExport={showExport}
            setShowExport={setShowExport}
            defaultData={keywordAll}
            selectkeywords={selectkeywords}
            insightData={true}
            pageName={selectedTab ? selectedTab : data?.key}
          /> :
            <ExportResearchKeyword
              csvdata={keywordAll}
              showExport={showExport}
              setShowExport={setShowExport}
              pageName={selectedTab ? selectedTab : data?.key}
              insightDefaultData={true}
            />
          }
        </div>
        {data?.data &&
          <ul className="intent-list">
            {data?.data && Object.entries(data?.data || {})?.map(([keyName], idx) => {
              const colorStyle = IntentColors[idx % IntentColors?.length];
              const activeClass = selectedTab === keyName
              return (
                <li className={activeClass ? 'active' : ''} key={idx} style={{ "--color": activeClass ? colorStyle?.color : "#A4A4A4", "--bg-color": activeClass ? colorStyle?.bgColor : '#F5F5F5' }} onClick={() => handleTab(keyName)}>
                  {colorStyle?.icons}
                  {keyName ? keyName : "-"}
                </li>
              );
            })}
          </ul>}

        <ToolkitProvider
          bootstrap4
          keyField="keyword"
          data={selectedTabData?.length > 0 ? selectedTabData : data?.items || []}
          columns={columnsData}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className="title-list-block total-keyword-aleart">
                  <strong style={{ color: "#581289" }}>{selectedTab !== 'all_keyword' && selectedTab ? selectedTab : ''} keywords ({selectedTabData?.length > 0 ? formatMoney(selectedTabData?.length) : data?.items?.length > 0 ? formatMoney(data?.items?.length) : 0})</strong> {!['question', 'serp'].includes(data?.key) && <>· Total Volume: <strong>{formatMoney(TotalVolume) ?? 0}</strong></>}
                  {/* <div className="btn btn-sm btn-secondary ms-auto gap-2">
                    <i className="ri-loop-right-line font-size-18"></i>Update metrics
                  </div> */}
                  <div className='download-column-block ms-auto'>
                    <Dropdown className="status-dropdown text-end" autoClose="outside">
                      <Dropdown.Toggle id="analytics-dropdown" className='btn-sm btn-secondary'> Manage Columns</Dropdown.Toggle>
                      <Dropdown.Menu className='analytics-dropdown-menu'>
                        <CustomToggleList
                          {...props.columnToggleProps}
                          tableId={tableId}
                          initialHiddenColumns={[]}
                        />
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  {selectkeywords?.length > 0 ?
                    <button className="btn btn-primary btn-sm" onClick={handleShowProject}><i className="ri-add-circle-line me-2 font-size-16"></i>Add to Project</button> :
                    ''
                  }
                </div>
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(selectedTabData?.length > 0 ? selectedTabData : data?.items, pagination)}
                  selectRow={selectRow}
                  loading={loading}
                  defaultSorted={defaultSorted}
                />
              </>
            )
          }
        </ToolkitProvider>
      </div >
    </>
  );
};

export default KeywordResearchInsight;
