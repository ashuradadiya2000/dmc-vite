import { useState } from "react";
import { ExportIcon } from "../../../components/icons/icons";
import CustomTable from "../../../components/table";
import { isArrayValid, textCapitalize } from "../../../helper";
import { Link } from "react-router-dom";
import ExportResearchKeyword from "../../../components/export-research-keyword";

const SerpTable = ({ data, loading, selectedLocation, handleShow }) => {
  const [showExport, setShowExport] = useState(false);

  const isValidUrl = (str) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  const columns = [
    {
      dataField: "url",
      text: <>URL</>,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{isValidUrl(item) ? <Link to={item} style={{ color: "#4180E5" }} target="_blank">{item}</Link> : item}</span>
        )
      },
    },
  ];

  const arrList = isArrayValid(data?.result_list)?.map(item => ({
    keyword: item,
  }));

  return (
    <>
      <div className="card card-body">
        <div className="title-block align-items-center">
          <div className="me-auto">
            <div className="d-block font-size-14" style={{ color: "#0F172999" }}>SERP Analysis for:</div>
            <h6> {selectedLocation?.name} </h6>
          </div>
          <div className="view-all-btn btn" onClick={() => handleShow(arrList, 'serp')}><ExportIcon /> View SERP </div>
          {arrList?.length > 0 && <ExportResearchKeyword
            csvdata={arrList}
            showExport={showExport}
            setShowExport={setShowExport}
            pageName="serp"
          />
          }
        </div>
        {data?.length === 0 ? <div className="page-loading">No Data Found</div> : data ? <>
          <ul className="intent-list">
            {data && Object.entries(data || {})?.map(([keyName, items], idx) => {
              const label = keyName ? textCapitalize(keyName?.replaceAll('_', ' ')) : "";
              return (
                keyName === "result_list" && items?.length > 0 && <li key={idx} style={{ "--color": "#364152", "--bg-color": "#F3F4F6" }}>
                  {label ? label : ""}
                </li>
              );
            })}
          </ul>
          {data && Object.entries(data || {})?.map(([keyName, items], i) => {
            return (
              keyName === "result_list" && items?.length > 0 ? <div className="table-main-block" key={i}>
                <h5><i className="ri-arrow-right-s-line"></i>{textCapitalize(keyName?.replaceAll('_', ' '))} <span>{items?.length ?? 0} items</span></h5>
                <CustomTable
                  bootstrap4
                  keyField="url"
                  data={items || []}
                  columns={columns}
                  loading={loading}
                />
              </div> : ''
            )
          })}
        </> : <div className="page-loading">No Data Found</div>}
      </div>
    </>
  );
};

export default SerpTable;
