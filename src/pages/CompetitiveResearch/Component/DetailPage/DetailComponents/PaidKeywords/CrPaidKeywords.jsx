import PaidKeywordsTabContent from "./PaidKeywordsTabContent";
import PaidKeywordsSectionTable from "../DetailsTables/PaidKeywordsSectionTable";

const CrPaidKeywords = ({searchData}) => {
  return (
    <>
      <PaidKeywordsTabContent />

      <div className="cr-keywords-tab-section mt-16px pb-4">
        <PaidKeywordsSectionTable  tableData={searchData?.competitiveData?.paid_keywords_data}/>
      </div>
    </>
  );
};

export default CrPaidKeywords;
