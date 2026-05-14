import  { useState } from "react";
import CrKeywordsLineChart from "../DetailsCharts/KeywordTabSectionCharts/CrKeywordsLineChart";

const CompetitorsTotalTraffic = () => {
  const [selectedDurationTab, setSelectedDurationTab] = useState("12M");
  const [showUpdates, setShowUpdates] = useState(true);
  const [allDataList, setAllDataList] = useState({
    categories: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    series: [
      {
        name: "Organic",
        data: [95, 110, 60, 105, 95, 95, 145, 55, 100, 115, 95, 95],
      },
      {
        name: "Organic (Old)",
        data: [10, 40, 25, 60, 60, 20, 48, 30, 32, 52, 35, 51],
      },
    ],
  });
  const handleToggle = () => {
    setShowUpdates(!showUpdates);
  };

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
        <div className="toggle-container">
          <span>Show Updates</span>
          <div
            className={`toggle-switch ${showUpdates ? "on" : "off"}`}
            onClick={handleToggle}
          >
            <div className="toggle-handle"></div>
          </div>
        </div>
      </div>
      <CrKeywordsLineChart
        allDataList={allDataList}
        colorMapping={colorMapping}
      />
      <div className="flex justify-end">
        <button className="primary-small-btn-outline rounded-lg" type="button">
          <i className="ri-upload-2-line"></i>
          Export
        </button>
      </div>
    </>
  );
};

export default CompetitorsTotalTraffic;
