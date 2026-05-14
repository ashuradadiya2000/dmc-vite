import { useEffect, useState } from "react";
import DisplayCard from "../../Common/DisplayCard";
import ChartCard from "../ChartCard";
import TableCR from "../../Common/TableCR";
import { formatOrganicValues } from "../../utils/common";
import BrandedNonBrandedChart from "../../Charts/BrandedNonBrandedChart";
import HorizontalStackedChart from "../../Charts/HorizontalStackedChart";
import StackedColumnChart from "../../Charts/StackedColumnChart";
import CompetitorAds from "../CompetitorAds";
import organicTrafficIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organicTrafficIcon.svg";
import organickeywordsIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organickeywordsIcon.svg";
import organicCostIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organicCostIcon.svg";
import domainIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/domainIcon.svg";
import backlinkIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/backlinkIcon.svg";
import refDomainIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/refDomainIcon.svg";
import organicPieChartIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organicPieChartIcon.svg";
import organickeywordsBlueIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/organickeywordsBlueIcon.svg";
import brandedIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/brandedIcon.svg";
import competitorIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/competitorIcon.svg";
import keywordRankingIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/keywordRankingIcon.svg";
import topPageIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/topPageIcon.svg";
import organicOverviewIcon from "../../../../../assets/images/competitive-research/icons/DetailPage/organic-overview-icon.svg";
import adsPromotionIcon from "../../../../../assets/images/competitive-research/icons/Dashboard/adsPromotionIcon.svg";

import { Link } from "react-router-dom";
import { postOrganicPieChartsData } from "../../../../../services/competitive-research";
import { toast } from "react-toastify";
import TableShimmer from "../../Common/TableShimmer";
import KeywordsTotalTraffic from "../../DetailPage/DetailComponents/KeywordTabSection/KeywordsTotalTraffic";
import TooltipCR from "../../Common/TooltipCR";
const OverviewTab = ({
  researchTab,
  setShowDetailsPage,
  searchData,
  setActiveTab,
  otherData,
  otherDataLoading,
  selectedKeywordsTab,
  setSelectedKeywordsTab,
}) => {
  const [pieChartDataLoading, setPieChartDataLoading] = useState(false);
  const [pieChartData, setPieChartData] = useState(null);

  const getPieChartsData = async () => {
    setPieChartDataLoading(true);

    const payload = {
      comp_res_id: searchData?.competitiveData?.competitive_research_id
        ? searchData?.competitiveData?.competitive_research_id
        : searchData?.competitiveData?.comp_res_id,
      address: searchData?.url,
      language_name: "English",
      location_name: searchData?.country?.name,
    };

    try {
      const { data, status } = await postOrganicPieChartsData(payload);
      if (status === 200) {
        setPieChartData(data?.data?.pie_chart_data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      toast.error(error?.response?.data?.message);
    } finally {
      setPieChartDataLoading(false);
    }
  };
  useEffect(() => {
    if (searchData?.competitiveData) {
      if (
        searchData?.competitiveData?.pie_chart_data?.length === 0 &&
        !pieChartData &&
        !searchData?.competitiveData?.is_limit_over
      ) {
        getPieChartsData();
      } else {
        setPieChartData(
          searchData?.competitiveData?.pie_chart_data &&
            searchData?.competitiveData?.pie_chart_data[0]
        );
      }
    }

    return () => {};
  }, []);

  const displayCardsForOrganicResearch = [
    {
      title: "Organic Traffic",
      value: formatOrganicValues(searchData?.competitiveData?.organic_traffic),
      percentage: formatOrganicValues(
        searchData?.competitiveData?.organic_etv_change_percent
      ),
      icon: organicTrafficIcon,
      borderColor: "#46C2D3",
    },
    {
      title: "Organic Keywords",
      value: formatOrganicValues(searchData?.competitiveData?.organic_keywords),
      newKeywordsValue: formatOrganicValues(
        searchData?.competitiveData?.new_organic_keywords_count
      ),
      isUp:
        searchData?.competitiveData?.is_up_organic &&
        Number(searchData?.competitiveData?.is_up_organic).toFixed(),
      isDown:
        searchData?.competitiveData?.is_down_organic &&
        Number(searchData?.competitiveData?.is_down_organic).toFixed(),
      icon: organickeywordsIcon,
      borderColor: "#484ADF",
    },
    {
      title: "Organic Traffic Cost",
      value: formatOrganicValues(
        searchData?.competitiveData?.organic_traffic_cost,
        "$"
      ),
      percentage: formatOrganicValues(
        searchData?.competitiveData?.organic_traffic_cost_change_percent
      ),
      icon: organicCostIcon,
      borderColor: "#F3931B",
    },
    {
      title: "Total Backlinks",
      value: formatOrganicValues(searchData?.competitiveData?.backlinks),
      icon: backlinkIcon,
      borderColor: "#F79A9C",
    },
    {
      title: "Referring Domain",
      value: formatOrganicValues(
        searchData?.competitiveData?.referring_domains
      ),
      icon: refDomainIcon,
      borderColor: "#05ECC2",
    },
    {
      title: "Spam Score",
      // value: formatOrganicValues(searchData?.competitiveData?.spam_score),
      value: searchData?.competitiveData?.spam_score
        ? `${searchData?.competitiveData?.spam_score}%`
        : "0%",
      icon: domainIcon,
      borderColor: "#46D34D",
    },
  ];

  const displayCards = displayCardsForOrganicResearch;

  const keywordsTableColumns = [
    {
      dataField: "keyword",
      text: "Keyword",
      classes: "ps-4",
      headerClasses: "ps-4",
    },
    { dataField: "search_volume", text: "Search Volume" },
    { dataField: "position", text: "Position" },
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
        return (
          <span className="">
            {/* {item?.cpc ? "$" + item?.cpc : "-"} */}
            {formatOrganicValues(item?.cpc, "$", null, 2)}
          </span>
        );
      },
    },
  ];

  const competitorDataHeaders = [
    {
      dataField: "domain",
      text: `Domains`,
      classes: "ps-4",
      headerClasses: "ps-4",
      headerStyle: () => {
        return { minWidth: 200, maxWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="text-sm">
            {/* <div className="text-blue">{item?.domain}</div> */}
            <div className="cr-text-primary">
              <Link
                to={"https://" + item?.domain}
                target="_blank"
                style={{ cursor: "pointer", textDecoration: "underline" }}
                className="cr-text-primary"
              >
                {item?.domain}
              </Link>
            </div>
          </div>
        );
      },
    },
    {
      dataField: "keyword_total",
      text: "Keyword Total",
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.keyword_total);
      },
    },
    {
      dataField: "avg_position",
      text: "Average Position",
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {formatOrganicValues(item?.avg_position, null)}
          </span>
        );
      },
    },
    {
      dataField: "estimated_paid_traffic_cost",
      text: "Traffic Cost",
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.estimated_paid_traffic_cost
              ? "$" + formatOrganicValues(item?.estimated_paid_traffic_cost)
              : "-"}
          </span>
        );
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
      dataField: "traffic",
      text: "Organic Traffic",
      formatter: (_, item) => {
        return formatOrganicValues(item?.traffic);
      },
    },
  ];
  const pieChartFormatedData = [
    {
      key: "australia_traffic",
      name: "Australia",
      y: pieChartData?.australia_traffic
        ? Number(pieChartData?.australia_traffic)
        : 0,
      color: "#7086FD",
    },
    {
      key: "dubai_traffic",
      name: "Dubai",
      y: pieChartData?.dubai_traffic ? Number(pieChartData?.dubai_traffic) : 0,
      color: "#6a994e",
    },
    {
      key: "india_traffic",
      name: "India",
      y: pieChartData?.india_traffic ? Number(pieChartData?.india_traffic) : 0,
      color: "#FFAE4C",
    },
    {
      key: "singapore_traffic",
      name: "Singapore",
      y: pieChartData?.singapore_traffic
        ? Number(pieChartData?.singapore_traffic)
        : 0,
      color: "#0077b6",
    },
    {
      key: "united_kingdom_traffic",
      name: "United Kingdom",
      y: pieChartData?.united_kingdom_traffic
        ? Number(pieChartData?.united_kingdom_traffic)
        : 0,
      color: "#5e548e",
    },
    {
      key: "united_states_traffic",
      name: "United States",
      y: pieChartData?.united_states_traffic
        ? Number(pieChartData?.united_states_traffic)
        : 0,
      color: "#6FD195",
    },
    {
      key: "others_traffic",
      name: "Other",
      y: pieChartData?.others_traffic
        ? Number(pieChartData?.others_traffic)
        : 0,
      color: "#46C2D3",
    },
  ].filter((item) => item.y);
  const pieChartKeywordsFormatedData = [
    {
      key: "australia_keywords",
      name: "Australia",
      y: pieChartData?.australia_keywords
        ? Number(pieChartData?.australia_keywords)
        : 0,
      color: "#46C2D3",
    },
    {
      key: "dubai_keywords",
      name: "Dubai",
      y: pieChartData?.dubai_keywords
        ? Number(pieChartData?.dubai_keywords)
        : 0,
      color: "#8cb369",
    },
    {
      key: "india_keywords",
      name: "India",
      y: pieChartData?.india_keywords
        ? Number(pieChartData?.india_keywords)
        : 0,
      color: "#F3931B",
    },
    {
      key: "singapore_keywords",
      name: "Singapore",
      y: pieChartData?.singapore_keywords
        ? Number(pieChartData?.singapore_keywords)
        : 0,
      color: "#31572c",
    },
    {
      key: "united_kingdom_keywords",
      name: "United Kingdom",
      y: pieChartData?.united_kingdom_keywords
        ? Number(pieChartData?.united_kingdom_keywords)
        : 0,
      color: "#5e548e",
    },
    {
      key: "united_states_keywords",
      name: "United States",
      y: pieChartData?.united_states_keywords
        ? Number(pieChartData?.united_states_keywords)
        : 0,
      color: "#6FD195",
    },
    {
      key: "others_keywords",
      name: "Other",
      y: pieChartData?.others_keywords
        ? Number(pieChartData?.others_keywords)
        : 0,
      color: "#FF99C8",
    },
  ].filter((item) => item.y);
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
          <h4 className="w-fit">Organic Overview</h4>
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
            newKeywordsValue={card.newKeywordsValue}
          />
        ))}
      </div>
      <div className="organic-keywords-container ">
        <div className="cr-improvments-in-website">
          <div className="header-left">
            <img
              src={organicPieChartIcon}
              alt="icon"
              className="chart-icon"
              style={{ width: "35px", height: "35px" }}
            />

            <span className="title">Organic Traffic</span>
            <div className="ml-2">
              <TooltipCR
                values="Organic Traffic Organic traffic represents visitors who land on your website through unpaid search engine listings. With competitive research tools, you can monitor not only your own organic traffic but also that of your competitors—revealing which pages drive the most traffic and why. Analyzing traffic by country gives insight into your competitors’ global reach and audience distribution."
                icons={<i className="ri-information-line text-2xl "></i>}
              />
            </div>
          </div>
          <button
            className={` ${"primary-small-btn-outline"} rounded-lg `}
            type="button"
            onClick={() => {
              setActiveTab("keywords");
              setSelectedKeywordsTab("totalTraffic");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            View Details
          </button>
        </div>
        {otherDataLoading ? (
          <div style={{ padding: "1rem" }}>
            {/* Line Chart Area */}
            <div
              className="shimmer-wrapper"
              style={{ height: "280px", width: "100%" }}
            >
              <div className="shimmer" />
            </div>
          </div>
        ) : (
          <KeywordsTotalTraffic competitiveData={searchData?.competitiveData} />
        )}
      </div>
      <div className="chart-container">
        <ChartCard
          title="Organic Traffic by country"
          dropdownOptions={[
            { name: "Traffic Share", label: "Traffic Share" },
            { name: "Engagement", label: "Engagement" },
          ]}
          chartIcon={organicPieChartIcon}
          activeTab={researchTab}
          pieChartData={pieChartFormatedData}
          defaultDropDownValue={{
            name: "Traffic Share",
            label: "Traffic Share",
          }}
          dataLoading={pieChartDataLoading}
          noData={pieChartFormatedData.length === 0 ? true : false}
          viewDetailsOnclick={() => {
            setActiveTab("keywords");
            setSelectedKeywordsTab("totalTraffic");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          tooltipText={
            "Organic Traffic Organic traffic represents visitors who land on your website through unpaid search engine listings. With competitive research tools, you can monitor not only your own organic traffic but also that of your competitors—revealing which pages drive the most traffic and why. Analyzing traffic by country gives insight into your competitors’ global reach and audience distribution."
          }
        />

        <ChartCard
          title="Organic Keywords by country"
          dropdownOptions={[
            { name: "Search Volume", label: "Search Volume" },
            { name: "Competition", label: "Competition" },
          ]}
          chartIcon={organicPieChartIcon}
          activeTab={researchTab}
          pieChartData={pieChartKeywordsFormatedData}
          noData={pieChartKeywordsFormatedData.length === 0 ? true : false}
          defaultDropDownValue={{
            name: "Search Volume",
            label: "Search Volume",
          }}
          dataLoading={pieChartDataLoading}
          viewDetailsOnclick={() => {
            setActiveTab("keywords");
            setSelectedKeywordsTab("keywords");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          tooltipText={
            "Organic keywords are search terms that drive unpaid traffic from search engines like Google. Competitive research tools allow you to uncover which keywords your competitors rank for, identify keyword gaps, and benchmark your own performance. You can also analyze these keywords by region to localize your SEO efforts."
          }
        />
      </div>
      {/* organic keywords table */}
      <div className="w-full">
        <TableCR
          icon={organickeywordsBlueIcon}
          title={"Organic Keywords"}
          data={searchData?.competitiveData?.organic_keywords_data?.slice(0, 4)}
          columns={keywordsTableColumns}
          activeTab={researchTab}
          viewDetailsFunc={() => {
            setActiveTab("keywords");
            setSelectedKeywordsTab("keywords");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          tooltipText={
            "Organic keywords are search terms that drive unpaid traffic from search engines like Google. Competitive research tools allow you to uncover which keywords your competitors rank for, identify keyword gaps, and benchmark your own performance. You can also analyze these keywords by region to localize your SEO efforts."
          }
        />
      </div>
      <div className="mt-16px">
        <BrandedNonBrandedChart
          icon={brandedIcon}
          title="Branded vs. Non-Branded Keywords"
          brandedNonBrandedData={{
            branded:
              searchData?.competitiveData?.branded_organic_keywords_count,
            nonBranded:
              searchData?.competitiveData?.non_branded_organic_keywords_count,
          }}
          tooltipText={
            'Branded keywords mention a specific brand name (e.g., "Adidas running shoes"), while non-branded keywords are generic terms (e.g., "best running shoes"). Competitive tools help you compare how much branded vs. non-branded traffic your competitors get—ideal for understanding brand strength and market visibility.'
          }
        />
      </div>
      <div className="mt-16px">
        <HorizontalStackedChart
          title="SERP Features"
          chartData={searchData?.competitiveData?.serp_features_counts}
        />
      </div>
      {/* organic competitor table */}
      <div className="w-full mt-16px">
        {otherDataLoading ? (
          <div className="organic-keywords-table-container my-2">
            <TableShimmer rowsLength={4} />
          </div>
        ) : (
          <TableCR
            icon={competitorIcon}
            title="Organic competitor"
            data={searchData?.competitiveData?.competitors_domain_chart_data?.slice(
              0,
              4
            )}
            columns={competitorDataHeaders}
            activeTab={researchTab}
            viewDetailsFunc={() => {
              setActiveTab("competitors");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            tooltipText={
              "An organic competitor is any site ranking for the same non-paid keywords as your website. Competitive research tools help you identify these competitors, assess their strengths, and develop strategies to outrank them."
            }
          />
        )}
      </div>
      {/* bar chart */}
      <div className="w-full mt-16px">
        <StackedColumnChart
          icon={keywordRankingIcon}
          title="Organic Competitors by Total Keyword"
          chartData={searchData?.competitiveData?.competitors_domain_chart_data?.slice(
            0,
            5
          )}
          otherDataLoading={otherDataLoading}
        />
      </div>
      {/* Top Pages table */}
      <div className="w-full mt-16px">
        {otherDataLoading ? (
          <div className="organic-keywords-table-container my-2">
            <TableShimmer rowsLength={4} />
          </div>
        ) : (
          <TableCR
            icon={topPageIcon}
            title={"Pages in Organic Search"}
            data={searchData?.competitiveData?.page_summary_data?.slice(0, 4)}
            columns={topPagesHeaders}
            activeTab={researchTab}
            viewDetailsFunc={() => {
              setActiveTab("pages");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            tooltipText={
              "Discover which of your competitors’ pages attract the most organic traffic. These top-performing pages offer insight into high-converting content formats, keyword usage, and content structure you can learn from or improve upon."
            }
          />
        )}
      </div>
      {/* Paid Overview */}
      <div className="cr-keywords-title  mt-10">
        {" "}
        <div className="title-container">
          <img
            src={organicOverviewIcon}
            alt="icon"
            className="overview icon"
            style={{ width: "26px", height: "26px" }}
          />
          <h4 className="w-fit">Paids Overview</h4>
        </div>
        <hr className="overview-line" />
      </div>
      {/* competitors ads */}
      <div className="mt-16px CompetitorAdContainer">
        <CompetitorAds
          icon={adsPromotionIcon}
          title={"Ad Copies"}
          searchData={searchData}
          otherDataLoading={otherDataLoading}
          activeTab={researchTab}
          viewDetailsFunc={() => {
            setActiveTab("adsCopies");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
    </div>
  );
};

export default OverviewTab;
