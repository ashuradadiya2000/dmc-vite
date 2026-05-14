import RankingChangesTabContent from "./RankingChangesTabContent";
import RankingChangesSectionTable from "../DetailsTables/RankingChangesSectionTable";

const CrRankingChanges = () => {
  return (
    <>
      <div className="cr-keywords-tab-section mt-16px">
        <div className="keyword-tab-container">
          <RankingChangesTabContent />
        </div>
      </div>
      <div className="cr-keywords-tab-section mt-16px pb-4">
        <RankingChangesSectionTable />
      </div>
    </>
  );
};

export default CrRankingChanges;
