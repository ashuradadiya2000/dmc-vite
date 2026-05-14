import React, { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../../../../../components/select';
import CustomTable from '../../../../../../../components/table';
import { calculateSum } from '../../../../../../../helper';
import TablePagination from '../../../../../../../components/table/table-pagination';
import { useParams } from 'react-router-dom';
import staticData from '../../../json/conversion-table-data.json'; 

const ConversionTable = () => {
  const { id } = useParams();
  const [conversionList, setConversionList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectDimension, setSelectDimension] = useState({ dimensionValue: "Schedule A Call Pop Up" });

  useEffect(() => {
    setLoading(true);
    const { currentList, preList } = staticData;

    const currentArrayList = currentList.map(item => ({
      currentName: item.currentData,
      conversionItem: [item], 
    }));

    const preArrayList = preList.map(item => ({
      preName: item.preData,
      conversionItem: [item], 
    }));

    const filteredData = currentArrayList.map(item => {
      const totalConversions = calculateSum(item.conversionItem.map(el => el.totalRevenue));
      return {
        currentName: item.currentName,
        totalConversions: totalConversions,
        conversionItem: item.conversionItem,
      };
    });
    
    setConversionList(filteredData);
    setLoading(false);
  }, []);

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      headerStyle: () => {
        return { minWidth: 50, width: 50 };
      },
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'currentName',
      text: 'Default channel group',
      formatter: (_, item) => {
        return <>{item?.currentName}</>;
      },
    },
    {
      text: 'Total Conversion',
      formatter: (_, item) => {
        return <>{item?.totalConversions ? item?.totalConversions : 0}</>;
      },
    },
    {
      text: (
        <div className='conversion-list-select'>
          <SearchSelect
            options={[
              { dimensionValue: "Schedule A Call Pop Up" },
              { dimensionValue: "Click Thank You NEW" },
              { dimensionValue: "Video Complete" },
              { dimensionValue: "GA4 Email Click" },
            ]}
            getOptionLabel={(opt) => opt.dimensionValue}
            getOptionValue={(opt) => opt.dimensionValue}
            value={selectDimension ?? []}
            placeholder="Select channel group..."
            onChange={(obj) => setSelectDimension(obj)}
            formatOptionLabel={uniqueData => (
              <div className="project-item text-capitalize">
                <span>{uniqueData?.dimensionValue?.replaceAll('_', ' ')}</span>
              </div>
            )}
            maxMenuHeight={150}
          />
        </div>
      ),
      formatter: (_, item) => {
        return (
          <>
            {item?.conversionItem[0]?.totalRevenue ? item?.conversionItem[0]?.totalRevenue : 0}
          </>
        );
      },
    },
  ];

  const tableId = 'conversion';
  const { pagination } = TablePagination(conversionList, tableId, 10);

  return (
    <div className="gtable conversion-table dropdown-table">
      <CustomTable
        bootstrap4
        keyField="id"
        data={conversionList || []}
        columns={columns}
        pagination={pagination}
        loading={loading}
      />
    </div>
  );
};

export default ConversionTable;
