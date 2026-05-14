import SubDomainsTable from "./DetailsTables/SubDomainsTable";
import TableShimmer from "../../Common/TableShimmer";
import { useMemo } from "react";

const CrSubdomains = ({ searchData, otherData, otherDataLoading }) => {
  const tableData = useMemo(() => {
    const rawData = searchData?.competitiveData?.subdomains_data || [];

    return rawData?.map((item, index) =>
      item.id !== undefined ? item : { ...item, id: index }
    );
  }, [searchData]);
  
  return (
    <div className="cr-keywords-tab-section mt-16px pb-4">
      {otherDataLoading ? (
        <TableShimmer />
      ) : (
        <SubDomainsTable tableData={tableData} />
      )}
    </div>
  );
};

export default CrSubdomains;
