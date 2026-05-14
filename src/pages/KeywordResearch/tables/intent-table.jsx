import CustomTable from "../../../components/table";
import ToolTipCustom from "../../../components/tooltip";
import { formatCash } from "../../../helper";
import { TrendDownIcon, TrendUpIcon } from "../../../components/icons/icons";
import { useState } from "react";
import IntentExportCard from "../../../components/export-research-keyword/intent-card";
import { IntentColors } from "../data";

const IntentTable = ({ data, loading, handleShow }) => {
  const columns = [
    {
      dataField: "keyword",
      text: <>Keyword</>,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{item?.keyword}</span>
        )
      },
    },
    {
      dataField: "avg_monthly_searches",
      text: <>Avg. mon. <ToolTipCustom values="	Avg. Monthly Searches" /></>,
      formatter: (_, item) => {
        return (
          <>{formatCash(item?.avg_monthly_searches)}</>
        )
      },
    },
    {
      dataField: "competition_index",
      text: <>Comp. <ToolTipCustom values="Competition Index" /></>,
    },
    {
      dataField: "competition",
      text: "Trend",
      formatter: (_, item) => {
        const trendIcons = item?.competition === "LOW" ? <TrendDownIcon /> : item?.competition === "HIGH" ? <TrendUpIcon /> : "-"
        return (
          <>{item?.competition ? trendIcons : '-'}</>
        )
      },
    },
  ];

  const [showExport, setShowExport] = useState(false);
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
          <h5 className="icons-title me-auto">Intent</h5>
          {data?.length !== 0 && <IntentExportCard
            csvdata={data}
            showExport={showExport}
            setShowExport={setShowExport}
          />}
        </div>
        {data?.length === 0 ? <div className="page-loading">No Data Found</div> : data ? <>
          <ul className="intent-list">
            {data && Object.entries(data || {})?.map(([keyName, items], idx) => {
              const colorStyle = IntentColors[idx % IntentColors?.length];
              return (
                <li key={idx} style={{ "--color": colorStyle?.color, "--bg-color": colorStyle?.bgColor }} onClick={() => handleShow(items, keyName, data)}>
                  {colorStyle?.icons}
                  {keyName ? keyName : "-"}
                </li>
              );
            })}
          </ul>
          <div className="row g-3">
            {data && Object.entries(data || {})?.map(([keyName, items], i) => {
              const colorStyle = IntentColors[i % IntentColors?.length];
              return (
                <div className="col-md-6 col-xl-4" key={i}>
                  <div className="card-table-header" style={{ "--color": colorStyle?.color, "--bg-color": colorStyle?.bgColor }}>
                    <h6>{keyName}</h6>
                    <div className="view-all" onClick={() => handleShow(items, keyName, data)}>View all {items?.length > 0 ? items?.length : 0} keywords <i className="ri-arrow-right-line"></i></div>
                  </div>
                  <CustomTable
                    bootstrap4
                    keyField="keyword"
                    data={items?.slice(0, 4) || []}
                    columns={columns?.sort((a, b) => a.id - b.id)}
                    loading={loading}
                    defaultSorted={defaultSorted}
                  />
                </div>
              )
            })}
          </div>
        </> : <div className="page-loading">No Data Found</div>}
      </div>
    </>
  );
};

export default IntentTable;
