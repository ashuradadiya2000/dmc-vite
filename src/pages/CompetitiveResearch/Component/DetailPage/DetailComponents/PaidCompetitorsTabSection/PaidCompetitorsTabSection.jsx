import keywordRankingIcon from "../../../../../../assets/images/competitive-research/icons/Dashboard/keywordRankingIcon.svg";
import PaidCompetitorsTabChart from "../DetailsCharts/PaidCompetitorsTabCharts/PaidCompetitorsTabChart";
import PaidCompetitorsTabSectionTable from "../DetailsTables/PaidCompetitorsTabSectionTable";
import paidCompKeywordIcon from "../../../../../../assets/images/competitive-research/icons/DetailPage/paidCompKeywordIcon.svg";
import paidComTraffic from "../../../../../../assets/images/competitive-research/icons/DetailPage/paidComTraffic.svg";
import paidComTrafficCost from "../../../../../../assets/images/competitive-research/icons/DetailPage/paidComTrafficCost.svg";
import PaidCompetitorDisplayCard from "./Components/PaidCompetitorDisplayCard";
import TableShimmer from "../../../Common/TableShimmer";

const PaidCompetitorsTabSection = ({ searchData, otherDataLoading }) => {
  const displayCards = [
    {
      title: "Keyword",
      value: "5,383",
      percentage: "32",
      icon: paidCompKeywordIcon,
      borderColor: "#46C2D3",
    },
    {
      title: "Traffic",
      value: "9,238",
      percentage: "32",
      icon: paidComTraffic,
      borderColor: "#46C2D3",
    },
    {
      title: "Traffic Cost",
      value: "4,689",
      percentage: "32",
      icon: paidComTrafficCost,
      borderColor: "#46C2D3",
    },
  ];
  return (
    <div className="paid-competitors-tab-section">
      <div className="display-card-container">
        {displayCards.map((card, index) => (
          <PaidCompetitorDisplayCard
            key={index}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            icon={card.icon}
            borderColor={card.borderColor}
          />
        ))}
      </div>
      <div className="cr-keywords-tab-section mt-16px no-border">
        <PaidCompetitorsTabChart
          icon={keywordRankingIcon}
          title={"Competitive Positioning Map"}
        />
      </div>
      <div className="cr-keywords-tab-section mt-16px pb-4 no-border">
        {otherDataLoading ? (
          <TableShimmer />
        ) : (
          <PaidCompetitorsTabSectionTable
            tableData={
              searchData?.competitiveData?.competitors_domain_chart_data_paid
            }
          />
        )}
      </div>
    </div>
  );
};

export default PaidCompetitorsTabSection;
