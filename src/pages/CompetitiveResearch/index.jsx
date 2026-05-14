import { useState } from "react";
import CompetitiveResearchPage from "./Component/MainPage/CompetitiveResearchPage";
import DashboardPage from "./Component/Dashboard/DashboardPage";

const CompetitiveResearch = () => {
  const [currentPage, setCurrentPage] = useState("mainPage");
  const [searchData, setSearchData] = useState({});
  const [userDomainHistory, setUserDomainHistory] = useState(null);
  const [showUserDomainHistoryPage, setShowUserDomainHistoryPage] = useState(false)
  return (
    <>
      {currentPage === "dashboard" ? (
        <DashboardPage
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          searchData={searchData}
          setSearchData={setSearchData}
          userDomainHistory={userDomainHistory}
          setUserDomainHistory={setUserDomainHistory}
          showUserDomainHistoryPage={showUserDomainHistoryPage}
          setShowUserDomainHistoryPage={setShowUserDomainHistoryPage}
        />
      ) : (
        <CompetitiveResearchPage
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          searchData={searchData}
          setSearchData={setSearchData}
          userDomainHistory={userDomainHistory}
          setUserDomainHistory={setUserDomainHistory}
          setShowUserDomainHistoryPage={setShowUserDomainHistoryPage}
        />
      )}
    </>
  );
};

export default CompetitiveResearch;
