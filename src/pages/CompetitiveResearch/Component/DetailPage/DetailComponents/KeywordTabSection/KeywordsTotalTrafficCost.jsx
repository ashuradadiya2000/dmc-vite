import { useEffect, useState } from "react";
import { formatDataLineCharts } from "../../../utils/common";
import CrKeywordsLineChart from "../DetailsCharts/KeywordTabSectionCharts/CrKeywordsLineChart";

const KeywordsTotalTrafficCost = ({ competitiveData }) => {
  const [selectedDurationTab, setSelectedDurationTab] = useState("12M");
  const [showUpdates, setShowUpdates] = useState(true);
  const organicChartData = competitiveData?.traffic_cost_history_chart_data;
  const seriesData = [
    {
      name: "Traffic Cost",
      datakey: "estimated_paid_traffic_cost",
    },
  ];
  const resultsToShow = formatDataLineCharts(
    organicChartData,
    selectedDurationTab,
    seriesData
  );
  const [allDataList, setAllDataList] = useState(resultsToShow);

  useEffect(() => {
    setAllDataList(
      formatDataLineCharts(organicChartData, selectedDurationTab, seriesData)
    );

    return () => { };
  }, [selectedDurationTab]);

  const tabs = ["6M", "12M", "18M", "24M", "30M", "36M", "ALL"];

  const colorMapping = ["#3022AC"];

  return (
    <>
      <div className="filtersContainer">
        <div className="duration-tabs no-scrollbar">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`duration-tab-item ${selectedDurationTab === tab ? "active" : ""
                }`}
              onClick={() => setSelectedDurationTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>
      <CrKeywordsLineChart
        allDataList={allDataList}
        colorMapping={colorMapping}
      />
    </>
  );
};

export default KeywordsTotalTrafficCost;
