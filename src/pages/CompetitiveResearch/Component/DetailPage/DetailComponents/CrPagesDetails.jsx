import PagesTabSectionTable from './DetailsTables/PagesTabSectionTable'
import TableShimmer from '../../Common/TableShimmer'
import { useMemo } from 'react';

const CrPagesDetails = ({searchData,otherData, otherDataLoading}) => {
  const tableData = useMemo(() => {
    const rawData =
      searchData?.competitiveData?.page_summary_data || [];

    return rawData?.map((item, index) =>
      item.id !== undefined ? item : { ...item, id: index }
    );
  }, [searchData]);
  return (
    <div className="cr-keywords-tab-section mt-16px pb-4">
      {otherDataLoading ? (
          <TableShimmer/>
        ) :
      <PagesTabSectionTable tableData={tableData}/>}
    </div>
  )
}

export default CrPagesDetails