import greenPlaneIcon from "../../../../../.././assets/images/competitive-research/icons/Dashboard/greenPlaneIcon.svg";
import redPlaneIcon from "../../../../../.././assets/images/competitive-research/icons/Dashboard/redPlaneIcon.svg";
import KeywordsBacklinksSection from "./KeywordsBacklinksSection";
import KeywordsTotalTraffic from "./KeywordsTotalTraffic";
import KeywordsTabContent from "./KeywordsTabContent";
import KeywordsTotalTrafficCost from "./KeywordsTotalTrafficCost";
import KeywordsTabSectionTable from "../DetailsTables/KeywordsTabSectionTable";
import { formatOrganicValues } from "../../../utils/common";
import TooltipCR from "../../../Common/TooltipCR";
import { useEffect, useMemo, useState } from "react";
import { postMoreKeywordsData } from "../../../../../../services/competitive-research";
import { toast } from "react-toastify";

const KeywordsTabSection = ({
  searchData,
  setSearchData,
  otherData,
  otherDataLoading,
  selectedKeywordsTab,
  setSelectedKeywordsTab,
}) => {
  const [moreKeywordsLoading, setMoreKeywordsLoading] = useState(false);
  const [keywordsDataLimit, setKeywordsDataLimit] = useState(null);
  const [onlyNew, setOnlyNew] = useState(false);

  const metrics = [
    {
      title: "Organic Traffic",
      key: "totalTraffic",
      value: formatOrganicValues(searchData?.competitiveData?.organic_traffic),
      change: formatOrganicValues(
        searchData?.competitiveData?.is_up_organic_total
      ),
      percentage: formatOrganicValues(
        searchData?.competitiveData?.organic_etv_change_percent
      ),
      positive: true,
    },
    {
      title: "Keywords",
      key: "keywords",
      value: formatOrganicValues(searchData?.competitiveData?.organic_keywords),
      change: "32",
      isUp:
        searchData?.competitiveData?.is_up_organic &&
        Number(searchData?.competitiveData?.is_up_organic).toFixed(),
      isDown:
        searchData?.competitiveData?.is_down_organic &&
        Number(searchData?.competitiveData?.is_down_organic).toFixed(),
      positive: false,
    },
    {
      title: "Organic Traffic Cost",
      key: "totalTrafficCost",
      value: formatOrganicValues(
        searchData?.competitiveData?.organic_traffic_cost,
        "$"
      ),
      percentage: formatOrganicValues(
        searchData?.competitiveData?.organic_traffic_cost_change_percent
      ),
      change: "32",
      positive: true,
    },
  ];
  const getKeywordsTabContent = () => {
    switch (selectedKeywordsTab) {
      case "totalTraffic":
        return (
          <KeywordsTotalTraffic competitiveData={searchData?.competitiveData} />
        );
      case "keywords":
        return (
          <KeywordsTabContent competitiveData={searchData?.competitiveData} />
        );
      case "totalTrafficCost":
        return (
          <KeywordsTotalTrafficCost
            competitiveData={searchData?.competitiveData}
          />
        );
      case "backlinks":
        return (
          <KeywordsBacklinksSection
            competitiveData={searchData?.competitiveData}
          />
        );
      default:
        break;
    }
  };
  const tableData = useMemo(() => {
    const rawData = searchData?.competitiveData?.organic_keywords_data || [];

    return rawData?.map((item, index) =>
      item.id !== undefined ? item : { ...item, id: index }
    );
  }, [searchData]);
  const getMoreKeywordsData = async () => {
    setMoreKeywordsLoading(true);

    const payload = {
      address: searchData?.url,
      language_name: "English",
      location_name: searchData?.country?.name,
      location_code: searchData?.country?.id,
      limit: keywordsDataLimit?.value,
      is_new: onlyNew,
    };

    try {
      const { data, status } = await postMoreKeywordsData(payload);
      if (status === 200) {
        setSearchData((prev) => {
          return {
            ...prev,
            ["competitiveData"]: {
              ...prev?.competitiveData,
              ["organic_keywords_data"]: data?.data?.organic_keywords ?? [],
            },
          };
        });
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      toast.error(error?.response?.data?.message);
    } finally {
      setMoreKeywordsLoading(false);
    }
  };

  useEffect(() => {
    if (keywordsDataLimit) {
      getMoreKeywordsData();
    }
    return () => { };
  }, [keywordsDataLimit]);

  return (
    <>
      <div className="cr-keywords-tab-section mt-16px">
        {/* <KeyTabs/> */}
        {otherDataLoading ? (
          ""
        ) : (
          <div className="key-tabs no-scrollbar">
            {metrics.map((metric, index) => (
              <div
                className={`key-tab ${selectedKeywordsTab === metric.key ? "selected-key-tab" : ""
                  }`}
                key={index}
                onClick={() => {
                  setSelectedKeywordsTab(metric.key);
                }}
              >
                <h3>{metric.title}</h3>
                <p className="value flex items-center">
                  {metric.value}

                  {metric?.percentage && (
                    <span
                      className={
                        metric?.percentage < 0 ? "negative" : "positive"
                      }
                    >
                      {metric?.percentage}%{" "}
                      <span
                        className="display-card-icon"
                        style={{
                          rotate: metric?.percentage < 0 ? "180deg" : "",
                        }}
                      >
                        <img
                          style={{ width: "20px", height: "20px" }}
                          src={
                            metric?.percentage < 0
                              ? redPlaneIcon
                              : greenPlaneIcon
                          }
                          alt=""
                        />
                      </span>
                    </span>
                  )}
                  {metric?.isUp && (
                    <TooltipCR
                      values={
                        "Rank Went Up : The number of keywords for this domain that have improved their positions in Google Search results."
                      }
                      triggerElement={
                        <span
                          className="positive"
                        >
                          {metric?.isUp}%{" "}
                          <span
                            className="display-card-icon"
                          >
                            <img
                              style={{ width: "20px", height: "20px" }}
                              src={greenPlaneIcon}
                              alt=""
                            />
                          </span>
                        </span>
                      }
                    />
                  )}
                  {metric?.isDown && (
                    <TooltipCR
                      values={
                        "Rank Went Down : The number of keywords for this domain that have dropped in their positions in Google Search results."
                      }
                      triggerElement={
                        <span className="negative" style={{ color: "#f44336" }}>
                          {metric?.isDown}%{" "}
                          <span
                            className="display-card-icon "
                          // style={{ rotate: "180deg" }}
                          >
                            <img
                              className="rotate180"
                              style={{ width: "20px", height: "20px" }}
                              src={redPlaneIcon}
                              alt=""
                            />
                          </span>
                        </span>
                      }
                    />
                  )}
                  {/* </span> */}
                </p>
              </div>
            ))}
          </div>
        )}
        {otherDataLoading ? (
          <div style={{ padding: "1rem" }}>
            {/* Top Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            >
              {Array(4)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="shimmer-wrapper"
                    style={{ height: "80px" }}
                  >
                    <div className="animate-pulse" />
                  </div>
                ))}
            </div>

            {/* Line Chart Area */}
            <div
              className="shimmer-wrapper"
              style={{ height: "280px", width: "100%" }}
            >
              <div className="shimmer" />
            </div>
          </div>
        ) : (
          <div className="keyword-tab-container">{getKeywordsTabContent()}</div>
        )}
      </div>
      <div className="cr-keywords-tab-section mt-16px pb-4">
        <KeywordsTabSectionTable
          tableData={tableData}
          // getMoreKeywordsData={getMoreKeywordsData}
          moreKeywordsLoading={moreKeywordsLoading}
          keywordsDataLimit={keywordsDataLimit}
          setKeywordsDataLimit={setKeywordsDataLimit}
          onlyNew={onlyNew}
          setOnlyNew={setOnlyNew}
        />
      </div>
    </>
  );
};

export default KeywordsTabSection;
