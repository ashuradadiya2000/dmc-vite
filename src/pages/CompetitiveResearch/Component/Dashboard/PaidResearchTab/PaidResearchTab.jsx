import DisplayCard from "../../Common/DisplayCard";
import TableCR from "../../Common/TableCR";
import {  formatOrganicValues } from "../../utils/common";
import CompetitorAds from "../CompetitorAds";
import paidTrafficIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/paidTrafficIcon.svg";
import organickeywordsIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organickeywordsIcon.svg";
import organicCostIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organicCostIcon.svg";
import organickeywordsBlueIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organickeywordsBlueIcon.svg";
import competitorIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/competitorIcon.svg";
import topPaidPagesIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/topPaidPagesIcon.svg";
import adsPromotionIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/adsPromotionIcon.svg";
import paidPositionDistIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/paidPositionDistIcon.svg";
import JointBarChart from "../../Charts/JointBarChart";
import { Link } from "react-router-dom";
import TableShimmer from "../../Common/TableShimmer";
const PaidResearchTab = ({ researchTab, searchData, otherDataLoading }) => {
  const displayCardsForPaidResearch = [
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
      percentage: "32",
      icon: organickeywordsIcon,
      borderColor: "#484ADF",
    },
    {
      title: "Paid Traffic Cost",
      value: formatOrganicValues(
        searchData?.competitiveData?.paid_traffic_cost,
        "$"
      ),
      percentage: "32",
      icon: organicCostIcon,
      borderColor: "#F3931B",
    },
  ];
  const displayCards = displayCardsForPaidResearch;
  

  const keywordsTableColumns = [
    {
      dataField: "keyword",
      text: "Keyword",
      classes: "ps-4",
      headerClasses: "ps-4",
    },
    { dataField: "search_volume", text: "Search Volume" },
    {
      dataField: "competition_level",
      text: "Competition",
      formatter: (_, item) => {
        return item?.competition_level ? item?.competition_level : "-";
      },
    },
    {
      dataField: "cpc",
      text: "CPC",
      formatter: (_, item) => {
        return <span className="">{item?.cpc ? "$" + item?.cpc : "-"}</span>;
      },
    },
  ];

  const competitorDataHeaders = [
    {
      dataField: "domain",
      text: "Competitor Domain",
      classes: "ps-4",
      headerClasses: "ps-4",
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url ">
              <Link
                to={"https://" + item?.domain}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.domain}
              </Link>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "keyword_total",
      text: "Paid Keywords",
      formatter: (_, item) => {
        return formatOrganicValues(item?.keyword_total);
      },
    },
    {
      dataField: "impressions_etv",
      text: "Paid Traffic",
      formatter: (_, item) => {
        return (
          <span className="">
            {formatOrganicValues(item?.impressions_etv, null, "%")}
          </span>
        );
      },
    },
    {
      dataField: "authenticityScore",
      text: "Authenticity Score",
      formatter: (_, item) => {
        return "-";
      },
    },
    {
      dataField: "referringDomain",
      text: "Referring Domain",
      formatter: (_, item) => {
        return "-";
      },
    },
  ];


  const topPagesHeaders = [
    {
      dataField: "url",
      text: "URL",
      classes: "ps-4",
      headerClasses: "ps-4",
      headerStyle: () => {
        return { minWidth: 300, maxWidth: 480 };
      },
      formatter: (_, item) => {
        return (
          <div className="text-sm">
            {/* <div className="text-blue">{item?.domain}</div> */}
            <div className="cr-text-primary">
              <Link
                to={item?.url}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.url}
              </Link>
            </div>
          </div>
        );
      },
    },
    {
      dataField: "traffic_paid",
      text: "Paid Traffic",
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic_paid);
      },
    },
    {
      dataField: "keywords_total_paid",
      text: "Total Keywords",
      formatter: (_, item) => {
        return formatOrganicValues(item?.keywords_total_paid);
      },
    },
    {
      dataField: "top_ranked_keywords",
      text: "Top Keyword",
      formatter: (_, item) => {
        return item?.top_ranked_keywords ? item?.top_ranked_keywords : "-";
      },
    },
  ];
  return (
    <>
      <div className="display-card-container">
        {displayCards.map((card, index) => (
          <DisplayCard
            key={index}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            icon={card.icon}
            borderColor={card.borderColor}
          />
        ))}
      </div>
      {/* organic keywords table */}
      <div className="w-full">
        <TableCR
          icon={organickeywordsBlueIcon}
          title={"Paid Keywords"}
          data={searchData?.competitiveData?.paid_keywords_data?.slice(0, 4)}
          columns={keywordsTableColumns}
          activeTab={researchTab}
        />
      </div>

      {/* paid competitor table */}
      <div className="w-full mt-16px">
        <JointBarChart
          icon={paidPositionDistIcon}
          title={"Paid Position Distribution"}
        />
      </div>
      <div className="w-full mt-16px">
        {otherDataLoading ? (
          <div className="organic-keywords-table-container my-2">
            <TableShimmer rowsLength={4} />
          </div>
        ) : (
          <TableCR
            icon={competitorIcon}
            title="Paid competitor"
            data={searchData?.competitiveData?.competitors_domain_chart_data_paid?.slice(
              0,
              4
            )}
            columns={competitorDataHeaders}
            activeTab={researchTab}
          />
        )}
      </div>

      {/* Top Pages table */}
      <div className="w-full mt-16px">
        {otherDataLoading ? (
          <div className="organic-keywords-table-container my-2">
            <TableShimmer rowsLength={4} />
          </div>
        ) : (
          <TableCR
            icon={topPaidPagesIcon}
            title={"Top Pages in Paid Search"}
            data={searchData?.competitiveData?.page_summary_data?.slice(0, 4)}
            columns={topPagesHeaders}
            activeTab={researchTab}
          />
        )}
      </div>
      {/* competitors ads */}
      <div className="mt-16px CompetitorAdContainer">
        <CompetitorAds icon={adsPromotionIcon} title={"Ad Copies"} searchData={searchData} otherDataLoading={otherDataLoading}/>
      </div>
    </>
  );
};

export default PaidResearchTab;
