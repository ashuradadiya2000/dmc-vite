import { useState } from "react";
import PieChart from "../Charts/PieChart";
import TooltipCR from "../Common/TooltipCR";

const ChartCard = ({
  title,
  dropdownOptions,
  chartIcon,
  pieChartData = [
    { name: "Australia", y: 30, color: "#7086FD" },
    { name: "France", y: 20, color: "#6FD195" },
    { name: "Canada", y: 10, color: "#FFAE4C" },
    { name: "Other", y: 5, color: "#07DBFA" },
  ],
  activeTab = "organic",
  defaultDropDownValue = {
    name: "Traffic Share",
    label: "Traffic Share",
  },
  viewDetailsOnclick = () => {},
  dataLoading,
  noData,
  tooltipText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  showViewDetailsBtn = true,
}) => {
  const [selectedDropdown, setSelectedDropdown] =
    useState(defaultDropDownValue);
  return (
    <div className="chart-card">
      {/* Header Section */}
      <div className="chart-card-header">
        <div className="chart-card-title">
          <img
            src={chartIcon}
            alt="icon"
            className="chart-icon"
            style={{ width: "40px", height: "40px" }}
          />
          <span>{title}</span>
          {showViewDetailsBtn && (
            <div className="ml-2">
              <TooltipCR
                values={tooltipText}
                icons={<i className="ri-information-line text-2xl "></i>}
              />
            </div>
          )}
        </div>
      </div>

      {/* Chart Section */}
      {dataLoading ? (
        <>
          <div className="pie-chart-shimmer-container animate-pulse">
            <div className="pie-chart-shimmer" />
          </div>
        </>
      ) : noData ? (
        <div className="chart-card-body">No data found</div>
      ) : (
        <PieChart data={pieChartData} />
      )}

    </div>
  );
};

export default ChartCard;
