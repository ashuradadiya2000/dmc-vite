import { useState } from "react";
import SearchSelect from "../../../../../components/select";
import PaidPagesSectionTables from "./DetailsTables/PaidPagesSectionTable";
import TableShimmer from "../../Common/TableShimmer";
const CrPaidPagesDetail = ({ searchData, otherDataLoading }) => {
  const [searchValue, setSearchValue] = useState("");
  const [selectDomain, setSelectDomain] = useState(null);
  const domainOptions = [
    {
      value: "Advanced Filters",
      label: "Advanced Filters",
    },
  ];
  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchValue("");
  };

  return (
    <div>
      <div className="paid-keywords-filter-container">
        <div className="table-search-and-filter-container  no-scrollbar">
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
      <div className="cr-keywords-tab-section mt-16px pb-4">
        {otherDataLoading ? (
          <TableShimmer />
        ) : (
          <PaidPagesSectionTables
            tableData={searchData?.competitiveData?.page_summary_data}
          />
        )}
      </div>
    </div>
  );
};

export default CrPaidPagesDetail;
