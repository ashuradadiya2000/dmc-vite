import { useEffect, useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import CrPagesDetails from "./DetailComponents/CrPagesDetails";
import CrSubdomains from "./DetailComponents/CrSubdomains";
import CrTrafficDistribution from "./DetailComponents/CrTrafficDistribution";
import CrKeywordsDetail from "./DetailComponents/CrKeywordsDetail";
import CrAdsCopies from "./DetailComponents/CrAdsCopies";
import CrCompetitorsDetail from "./DetailComponents/CompetitorsTabSection/CrCompetitorsDetail";
import OrganicResearchTab from "../Dashboard/OrganicResearchTab/OrganicResearchTab";
import PaidResearchTab from "../Dashboard/PaidResearchTab/PaidResearchTab";
import CrPaidKeywords from "./DetailComponents/PaidKeywords/CrPaidKeywords";
import PaidCompetitorsTabSection from "./DetailComponents/PaidCompetitorsTabSection/PaidCompetitorsTabSection";
import CrPaidPagesDetail from "./DetailComponents/CrPaidPagesDetail";
import OverviewTab from "../Dashboard/OverviewTab/OverviewTab";
import CrBacklinksDetails from "./DetailComponents/CrBacklinksDetails";

const CRDetailPage = ({
  researchTab,
  countryOptions,
  searchData,
  setSearchData,
  otherData,
  otherDataLoading,
  setUrlValue,
  activeTab,
  setActiveTab,
  backlinkData,
  setBacklinkData,
  backlinkDataLoading,
  setBacklinkDataLoading,
}) => {
  // const [activeTab, setActiveTab] = useState("overview");
  const [selectedKeywordsTab, setSelectedKeywordsTab] =
    useState("totalTraffic");
  useEffect(() => {
    if (activeTab !== "overview") {
      setActiveTab("overview");
    }
  }, [researchTab]);

  // const detailsTabs = checkIfPaid(researchTab)
  //   ? paidResearchTabs
  //   : organicResearchTabs;
  const detailsTabs = [
    {
      eventKey: "overview",
      title: "Overview",
      component: (
        <OverviewTab
          researchTab={researchTab}
          searchData={searchData}
          setActiveTab={setActiveTab}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
          selectedKeywordsTab={selectedKeywordsTab}
          setSelectedKeywordsTab={setSelectedKeywordsTab}
        />
      ),
    },
    {
      eventKey: "keywords",
      title: "Keywords",
      component: (
        <CrKeywordsDetail
          searchData={searchData}
          setSearchData={setSearchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
          selectedKeywordsTab={selectedKeywordsTab}
          setSelectedKeywordsTab={setSelectedKeywordsTab}
        />
      ),
    },
    {
      eventKey: "backlink",
      title: "Backlink",
      component: (
        <CrBacklinksDetails
          searchData={searchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
          activeTab={activeTab}
          backlinkData={backlinkData}
          setBacklinkData={setBacklinkData}
          backlinkDataLoading={backlinkDataLoading}
          setBacklinkDataLoading={setBacklinkDataLoading}
        />
      ),
    },
    {
      eventKey: "competitors",
      title: "Competitors",
      component: (
        <CrCompetitorsDetail
          searchData={searchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
          setUrlValue={setUrlValue}
        />
      ),
    },
    {
      eventKey: "pages",
      title: "Pages",
      component: (
        <CrPagesDetails
          searchData={searchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
        />
      ),
    },
    {
      eventKey: "subdomains",
      title: "Subdomains",
      component: (
        <CrSubdomains
          searchData={searchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
        />
      ),
    },
    {
      eventKey: "trafficDistributionByCountry",
      title: "Traffic distribution by country",
      component: (
        <CrTrafficDistribution
          countryOptions={countryOptions}
          searchData={searchData}
        />
      ),
    },
    {
      eventKey: "adsCopies",
      title: "Ads copies",
      component: (
        <CrAdsCopies
          searchData={searchData}
          otherDataLoading={otherDataLoading}
        />
      ),
    },
    //  {
    //   eventKey: "paidOverview",
    //   title: "Paid Overview",
    //   component: (
    //     <PaidOverviewTab
    //       researchTab={researchTab}
    //       searchData={searchData}
    //       setActiveTab={setActiveTab}
    //       otherData={otherData}
    //       otherDataLoading={otherDataLoading}
    //       selectedKeywordsTab={selectedKeywordsTab}
    //       setSelectedKeywordsTab={setSelectedKeywordsTab}
    //     />
    //   ),
    // },
  ];

  return (
    <div className="cr-details-tabs">
      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        {detailsTabs?.map((item, index) => {
          return (
            <Tab eventKey={item.eventKey} title={item.title}>
              {item.component}
            </Tab>
          );
        })}
      </Tabs>
    </div>
  );
};

export default CRDetailPage;
