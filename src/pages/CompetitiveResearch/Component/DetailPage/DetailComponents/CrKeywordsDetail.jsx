import KeywordsTabSection from "./KeywordTabSection/KeywordsTabSection";

const CrKeywordsDetail = ({
  searchData,
  setSearchData,
  otherData,
  otherDataLoading,
  selectedKeywordsTab,
  setSelectedKeywordsTab,
}) => {
  return (
    <div className="">
      <div className="cr-keywords-title">Organic Traffic</div>
      <KeywordsTabSection
        searchData={searchData}
        setSearchData={setSearchData}
        otherData={otherData}
        otherDataLoading={otherDataLoading}
        selectedKeywordsTab={selectedKeywordsTab}
        setSelectedKeywordsTab={setSelectedKeywordsTab}
      />
    </div>
  );
};

export default CrKeywordsDetail;
