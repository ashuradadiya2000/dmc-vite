import { useEffect, useMemo, useState } from "react";
import { formatOrganicValues } from "../../utils/common";
import { toast } from "react-toastify";
import { postBacklinkData } from "../../../../../services/competitive-research";
import KeywordsBacklinksSection from "./KeywordTabSection/KeywordsBacklinksSection";
import BacklinkTabSectionTable from "./DetailsTables/BacklinkTabSectionTable";
import TableShimmer from "../../Common/TableShimmer";

const CrBacklinksDetails = ({
  searchData,
  otherData,
  otherDataLoading,
  activeTab,
  backlinkData,
  setBacklinkData,
  backlinkDataLoading,
  setBacklinkDataLoading,
}) => {
  const [selectedKeywordsTab, setSelectedKeywordsTab] =
    useState("totalTraffic");
  // const [backlinkData, setBacklinkData] = useState(null);
  // const [backlinkDataLoading, setBacklinkDataLoading] = useState(false);

  const getBacklinkData = async () => {
    setBacklinkDataLoading(true);

    const payload = {
      comp_res_id: searchData?.competitiveData?.competitive_research_id
        ? searchData?.competitiveData?.competitive_research_id
        : searchData?.competitiveData?.comp_res_id,
      address: searchData?.url,
    };

    try {
      const { data, status } = await postBacklinkData(payload);
      if (status === 200) {
        setBacklinkData(data?.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      toast.error(error?.response?.data?.message);
    } finally {
      setBacklinkDataLoading(false);
    }
  };
  useEffect(() => {
    if (activeTab === "backlink" && !backlinkData) {
      getBacklinkData();
    }
  }, [activeTab]);

  const metrics = [
    {
      title: "Backlinks",
      key: "totalTraffic",
      value: formatOrganicValues(searchData?.competitiveData?.backlinks),
      positive: true,
    },
    {
      title: "Referring Domain",
      key: "keywords",
      value: formatOrganicValues(
        searchData?.competitiveData?.referring_domains
      ),
      change: "32",
      positive: false,
    },
    {
      title: "IP’s",
      key: "totalTrafficCost",
      value: "43.7",
      value: formatOrganicValues(backlinkData?.ip_count),
      positive: true,
    },
  ];

  const tableData = useMemo(() => {
    const rawData = backlinkData?.backlinks || [];

    return rawData.map((item, index) =>
      item.id !== undefined ? item : { ...item, id: index }
    );
  }, [backlinkData]);

  return (
    <>
      <div className="cr-keywords-tab-section mt-16px">
        {backlinkDataLoading ? (
          ""
        ) : (
          <>
            <div className="display-card-container px-3">
              {metrics.map((card, index) => (
                <div className="display-card">
                  <div className="display-card-content">
                    <p className="display-card-title">{card?.title}</p>
                    <div className="card-data">
                      <span className="card-value">{card?.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="keyword-tab-container">
              <KeywordsBacklinksSection competitiveData={backlinkData} />
            </div>
          </>
        )}
        {backlinkDataLoading ? (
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
          <></>
        )}
      </div>
      <div className="cr-keywords-tab-section mt-16px pb-4">
        {backlinkDataLoading ? (
          <TableShimmer />
        ) : (
          <BacklinkTabSectionTable tableData={tableData} />
        )}
      </div>
    </>
  );
};

export default CrBacklinksDetails;
