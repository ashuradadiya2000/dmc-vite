import CustomTable from "../../../components/table";
import ToolTipCustom from "../../../components/tooltip";
import getSymbolFromCurrency from "currency-symbol-map";
import { formatCash } from "../../../helper";
import ExportResearchKeyword from "../../../components/export-research-keyword";
import { useState } from "react";

const ListTable = ({ data, loading, currency, plannerStatus, handleShow }) => {
  const [showExport, setShowExport] = useState(false);

  const columns = [
    {
      dataField: "keyword",
      text: <>Keyword <ToolTipCustom values="Get comprehensive analysis on keywords to improve your SEO strategy and boost your online visibility." /></>,
      sort: true,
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
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{formatCash(item?.avg_monthly_searches)}</>
        )
      },
    },
    {
      dataField: "competition",
      text: <>Competition Level <ToolTipCustom values={`"Competition" shows how competitive ad placement is for a keyword, specific to the location and Search Network targeting options that you've selected. The level of competition—low, medium, or high— is determined by the number of advertisers bidding on each keyword relative to all keywords across Google. If we don't have enough data, you'll see a dash (-).`} /></>,
      sort: true,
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
      headerStyle: { width: 250, minWidth: 250 },
    },
    {
      dataField: "top_of_page_bid_low",
      text: <>Top of bid (Low)</>,
      sort: true,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{item?.top_of_page_bid_low ? <>{getSymbolFromCurrency(currency)} {item?.top_of_page_bid_low}</> : '-'}</>
        )
      },
    },
    {
      dataField: "top_of_page_bid_high",
      text: <>Top of bid (High)</>,
      sort: true,
      headerStyle: { width: 250, minWidth: 250 },
      formatter: (_, item) => {
        return (
          <>{item?.top_of_page_bid_high ? <>{getSymbolFromCurrency(currency)} {item?.top_of_page_bid_high}</> : '-'}</>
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
  return (
    <>
      <div className="card card-body">
        <div className="title-block title-list-block">
          <h5 className="icons-title me-auto">All Related {plannerStatus === 'domain' ? 'URL' : 'Keyword'}</h5>
          <ExportResearchKeyword
            csvdata={data}
            showExport={showExport}
            setShowExport={setShowExport}
          />
        </div>
        <CustomTable
          bootstrap4
          keyField="keyword"
          data={data?.slice(0, 10) || []}
          columns={columns}
          defaultSorted={defaultSorted}
          loading={loading}
        />
        {data?.length > 0 && <div className="mt-4 text-center">
          <div className="view-all-btn btn" onClick={() => handleShow(data, 'all_keyword')}>
            View all {data?.length > 0 ? data?.length : 0} keywords <i className="ri-arrow-right-line"></i>
          </div>
        </div>
        }
      </div>
    </>
  );
};

export default ListTable;
