import { useMemo, useState } from "react";
import CompetitorsTabContent from "./CompetitorsTabContent";
import CompetitorsTabSectionTable from "../DetailsTables/CompetitorsTabSectionTable";
import StackedColumnChart from "../../../Charts/StackedColumnChart";
import keywordRankingIcon from "../../../../../../assets/images/competitive-research/icons/Dashboard/keywordRankingIcon.svg";
import TableShimmer from "../../../Common/TableShimmer";

const CrCompetitorsDetail = ({ searchData, setUrlValue, otherDataLoading }) => {
  const [selectedKeywordsTab, setSelectedKeywordsTab] =
    useState("totalTraffic");
  const metrics = [
    {
      title: "Total Traffic",
      key: "totalTraffic",
      value: 175,
      change: "32%",
      positive: true,
    },
    {
      title: "Keywords",
      key: "keywords",
      value: 2547,
      change: "32%",
      positive: false,
    },
    {
      title: "Total Traffic Cost",
      key: "totalTrafficCost",
      value: "$43.7",
      change: "32%",
      positive: true,
    },
    {
      title: "Backlinks",
      key: "backlinks",
      value: 4746,
      change: "32%",
      positive: true,
    },
  ];
  const getKeywordsTabContent = () => {
    switch (selectedKeywordsTab) {
      case "totalTraffic":
        return <CompetitorsTabContent />;
        break;
      case "keywords":
        return <CompetitorsTabContent />;
        break;
      case "totalTrafficCost":
        return <CompetitorsTabContent />;
        break;
      case "backlinks":
        return <CompetitorsTabContent />;
        break;
      default:
        break;
    }
  };
  const tableData = useMemo(() => {
    const rawData =
      searchData?.competitiveData?.competitors_domain_chart_data || [];

    return rawData?.map((item, index) =>
      item.id !== undefined ? item : { ...item, id: index }
    );
  }, [searchData]);

  return (
    <>
      <div className="cr-keywords-tab-section mt-16px">
        {/* <KeyTabs/> */}
        <div className="key-tabs no-scrollbar">
          {/* {metrics.map((metric, index) => (
            <div
              className={`key-tab ${
                selectedKeywordsTab === metric.key ? "selected-key-tab" : ""
              }`}
              key={index}
              onClick={() => {
                setSelectedKeywordsTab(metric.key);
              }}
            >
              <h3>{metric.title}</h3>
            </div>
          ))} */}
        </div>
        {/* <div className="keyword-tab-container">{getKeywordsTabContent()}</div> */}
        <div className="keyword-tab-container">
          <StackedColumnChart
            icon={keywordRankingIcon}
            title="Organic Competitors by Total Keyword"
            chartData={searchData?.competitiveData?.competitors_domain_chart_data?.slice(
              0,
              5
            )}
            showTraffic={true}
            showHeader={false}
            otherDataLoading={otherDataLoading}
          />
        </div>
      </div>
      <div className="cr-keywords-tab-section mt-16px pb-4">
        {otherDataLoading ? (
          <TableShimmer />
        ) : (
          <CompetitorsTabSectionTable
            tableData={tableData}
            setUrlValue={setUrlValue}
          />
        )}
      </div>
    </>
  );
};

export default CrCompetitorsDetail;
