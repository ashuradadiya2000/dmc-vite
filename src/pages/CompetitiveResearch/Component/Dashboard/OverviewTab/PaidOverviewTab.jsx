import DisplayCard from "../../Common/DisplayCard";
import { formatOrganicValues } from "../../utils/common";import organickeywordsIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organickeywordsIcon.svg";
import organicCostIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organicCostIcon.svg";
import organicOverviewIcon from "../../../../../assets/images/competitive-research/icons/DetailPage/organic-overview-icon.svg";
import paidTrafficIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/paidTrafficIcon.svg";
import KeywordsTabSectionTable from "../../DetailPage/DetailComponents/DetailsTables/KeywordsTabSectionTable";

const PaidOverviewTab = ({
  researchTab,
  setShowDetailsPage,
  searchData,
  setActiveTab,
  otherData,
  otherDataLoading,
  selectedKeywordsTab,
  setSelectedKeywordsTab,
}) => {

  const displayCardsForOrganicResearch = [
    {
      title: "Paid Traffic",
      value: formatOrganicValues(searchData?.competitiveData?.paid_traffic),
      percentage: formatOrganicValues(searchData?.competitiveData?.is_up_paid),
      icon: paidTrafficIcon,
      borderColor: "#46C2D3",
    },
    {
      title: "Paid Keywords",
      value: formatOrganicValues(searchData?.competitiveData?.paid_keywords),
      icon: organickeywordsIcon,
      borderColor: "#484ADF",
    },
    {
      title: "Paid Traffic Cost",
      value: formatOrganicValues(
        searchData?.competitiveData?.paid_traffic_cost,
        "$"
      ),
      icon: organicCostIcon,
      borderColor: "#F3931B",
    },
  ];

  const displayCards = displayCardsForOrganicResearch;


  return (
    <div className="overview-tab-container">
      <div className="cr-keywords-title mt-16px">
        {" "}
        <div className="title-container">
          <img
            src={organicOverviewIcon}
            alt="icon"
            className="overview icon"
            style={{ width: "26px", height: "26px" }}
          />
          <h4 className="w-fit">Paid Overview</h4>
        </div>
        <hr className="overview-line" />
      </div>
      <div className="display-card-container">
        {displayCards.map((card, index) => (
          <DisplayCard
            key={index}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            isUp={card.isUp}
            isDown={card.isDown}
            icon={card.icon}
            borderColor={card.borderColor}
          />
        ))}
      </div>
       <div className="cr-keywords-tab-section mt-16px pb-4">
        <KeywordsTabSectionTable title={"Paid Keywords"} exportPageName={"paidKeywords"} tableData={searchData?.competitiveData?.paid_keywords_data}/>
      </div>
    </div>
  );
};

export default PaidOverviewTab;
