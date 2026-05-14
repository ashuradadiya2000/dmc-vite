import  { useEffect, useState } from "react";
import CrKeywordsLineChart from "../DetailsCharts/KeywordTabSectionCharts/CrKeywordsLineChart";
import { formatDataLineCharts } from "../../../utils/common";

const KeywordsBacklinksSection = ({ competitiveData }) => {
  const [selectedDurationTab, setSelectedDurationTab] = useState("12M");
  const [showUpdates, setShowUpdates] = useState(true);
  const organicChartData = competitiveData?.backlinks_history_chart_data;
  const seriesData = [
    {
      name: "New Backlinks",
      datakey: "new_backlinks",
    },
    {
      name: "Lost Backlinks",
      datakey: "lost_backlinks",
    },
    {
      name: "Total Backlinks",
      datakey: "total_backlinks",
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

    return () => {};
  }, [selectedDurationTab]);
  
  const handleToggle = () => {
    setShowUpdates(!showUpdates);
  };

  const tabs = ["6M", "12M", "18M", "24M", "30M", "36M", "ALL"];

  const colorMapping = ["#3022AC", "#E58510", "#1DDEE5"];

  return (
    <>
      <div className="filtersContainer">
        <div className="duration-tabs no-scrollbar">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`duration-tab-item ${
                selectedDurationTab === tab ? "active" : ""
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

export default KeywordsBacklinksSection;
