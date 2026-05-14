import { useState } from "react";
import SearchSelect from "../../../../../../components/select";
import PaidKeywordsChart from "../DetailsCharts/PaidKeywordsCharts/PaidKeywordsChart";

const PaidKeywordsTabContent = () => {
  const [selectedDurationTab, setSelectedDurationTab] = useState("1M");
  const [searchValue, setSearchValue] = useState("");

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };
  const handleClearSearch = () => {
    setSearchValue("");
  };

  const tabs = ["1M", "2M", "1Y", "2Y", "All time"];

  const [selectDomain, setSelectDomain] = useState(null);
  const [selectedFilterTab, setSelectedFilterTab] = useState([]);

  const domainOptions = [
    {
      value: "Advanced Filters",
      label: "Advanced Filters",
    },
  ];
  const filterTabs = [
    { label: "New", count: 95 },
    { label: "Lost", count: 47 },
    { label: "Improved", count: 2 },
    { label: "Declined", count: 8 },
  ];

  const handleTabClick = (tabLabel) => {
    setSelectedFilterTab(
      (prev) =>
        prev.includes(tabLabel)
          ? prev.filter((tab) => tab !== tabLabel) // Deselect if already selected
          : [...prev, tabLabel] // Select if not selected
    );
  };
  return (
    <>
      <div className="paid-keywords-filter-container">
        <div className="table-search-and-filter-container  no-scrollbar">
          <div className="cr-table-filter-tabs  no-scrollbar">
            {filterTabs.map((tab) => (
              <div
                key={tab.label}
                className={`cr-table-tab ${
                  selectedFilterTab.includes(tab.label) ? "cr-table-active" : ""
                }`}
                onClick={() => handleTabClick(tab.label)}
              >
                {tab.label} <span>{tab.count}</span>
              </div>
            ))}
          </div>
          <div className="cr-search-with-icon">
            <input
              type="text"
              className="form-control"
              placeholder="Filter by keyword"
              value={searchValue ?? ""}
              onChange={handleSearchChange}
            />
            <button
              onClick={handleClearSearch}
              style={{ opacity: searchValue?.length > 0 ? 1 : 0 }}
              className="search-clear-btn"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
          <div className="">
            <SearchSelect
              options={domainOptions || []}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              value={selectDomain ?? ""}
              placeholder="Advanced Filters"
              onChange={(val) => {
                setSelectDomain(val);
              }}
              isSearchable={false}
              className="select-domain-dropdown"
              menuPortalTarget={document.body}
            />
          </div>
        </div>
      </div>
      <div className="cr-keywords-tab-section mt-16px paid-keywords-duration-container">
        <div className="keyword-tab-container">
          <div className="filtersContainer">
            <h6 className="text-2xl">New & Lost Keywords</h6>
            <div className="duration-tabs no-scrollbar">
              {tabs.map((tab) => (
                <div
                  key={tab}
                  className={`duration-tab-item ${
                    selectedDurationTab === tab ? "active" : ""
                  }`}
                  onClick={() => setSelectedDurationTab(tab)}
                >
                  {tab}
                </div>
              ))}
            </div>
          </div>
          <PaidKeywordsChart />
        </div>
      </div>
    </>
  );
};

export default PaidKeywordsTabContent;
