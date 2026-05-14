import  { useEffect, useState } from "react";
import CrKeywordsLineChart from "../DetailsCharts/KeywordTabSectionCharts/CrKeywordsLineChart";
import {  formatDataLineCharts } from "../../../utils/common";

const KeywordsTotalTraffic = ({ competitiveData }) => {
  const [selectedDurationTab, setSelectedDurationTab] = useState("12M");
  const organicChartData = competitiveData?.organic_etv_chart_data;
  const seriesData = [
    {
      name: "Organic",
      datakey: "etv",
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
      formatDataLineCharts(
        organicChartData,
        selectedDurationTab,
        seriesData
      )
    );

    return () => {};
  }, [selectedDurationTab]);

  const tabs = ["6M", "12M", "18M", "24M", "30M", "36M", "ALL"];

  const colorMapping = ["#3022AC", "#65558f"];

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

export default KeywordsTotalTraffic;
