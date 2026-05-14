import React, { useEffect, useState } from 'react';
import SearchSelect from '../../../../../../components/select';
import { GaConversion } from '../../../../../../services/google-analytics';
import moment from 'moment';
import CustomTable from '../../../../../../components/table';
import { calculateSum, formatLabel, getPagination, isArrayValid } from '../../../../../../helper';
import TablePagination from '../../../../../../components/table/table-pagination';
import { useParams } from 'react-router-dom';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';

const ConversionTable = ({ dateList, propertiesId, setConversionsList }) => {
  const { id } = useParams();
  const [conversionList, setConversionList] = useState([]);
  const [conversionData, setConversionData] = useState([]);
  const [conversionItems, setConversionItems] = useState('');
  const [loading, setLoading] = useState(false);
  const google_property_id = localStorage.getItem('google_property_id');

  useEffect(() => {
    if (google_property_id) {
      GoogleConversion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  // GoogleConversion Api
  const GoogleConversion = async () => {
    setConversionsList(null);
    setConversionList([]);
    try {
      if (propertiesId) {
        setLoading(true);
        const formData = new FormData();
        formData.append('propertyId', google_property_id);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaConversion(formData);
        if (status === 200) {
          ConversionData(data?.data?.currentConversions);
          setConversionItems(data?.data?.currentConversions);
          const currentArrayList = data?.data && Object.entries(data?.data?.currentConversions)?.map(([currentName, conversionItem]) => {
            return {
              currentName,
              conversionItem
            };
          });
          const preArrayList = data?.data && Object.entries(data?.data?.preConversions)?.map(([preName, conversionItem]) => {
            return {
              preName,
              conversionItem
            };
          });
          setConversionsList({
            currentConversions: currentArrayList,
            preConversions: preArrayList
          });
        }
      }
      setLoading(false);
    } catch (error) {
      setConversionsList(null);
      setConversionList([]);
      setLoading(false);
    }
  };

  const ConversionData = (list) => {
    const arrayList = list && Object.entries(list)?.map(([currentName, conversionItem]) => {
      return {
        currentName,
        conversionItem
      };
    });

    setConversionData(arrayList);

    const filteredData = isArrayValid(arrayList)?.map(item => {
      const totalConversions = calculateSum(isArrayValid(item?.conversionItem)?.map(el => el?.conversions) ?? []);
      const filteredConversionItem = Array.isArray(item?.conversionItem) ? item?.conversionItem?.filter(el => el?.dimensionValue === selectDimension?.dimensionValue) : [];
      return {
        currentName: item?.currentName,
        totalConversions: totalConversions,
        conversionItem: Array.isArray(filteredConversionItem) ? filteredConversionItem.slice() : [],
      };
    });
    setConversionList(filteredData);
  }

  const arrayMerged = [].concat(...Object.values(conversionItems));

  const uniqueData = Object.values(arrayMerged?.reduce((acc, obj) => {
    acc[obj?.dimensionValue] = obj;
    return acc;
  }, {}));

  const [selectDimension, setSelectDimension] = useState([]);

  useEffect(() => {
    if (selectDimension) {
      const filteredData = isArrayValid(conversionData)?.map(item => {
        // const totalConversions = item && item?.conversionItem ? item?.conversionItem.reduce((sum, el) => sum + parseInt(el?.conversions), 0) : 0;
        const totalConversions = item && item?.conversionItem && item?.conversionItem?.length ? item?.conversionItem?.reduce((sum, el) => sum + parseInt(el?.conversions), 0) : 0;
        return {
          currentName: item?.currentName,
          totalConversions: totalConversions,
          // conversionItem: item?.conversionItem?.filter(el => el?.dimensionValue === selectDimension?.dimensionValue),
          conversionItem: item && item?.conversionItem && item?.conversionItem?.length ? item?.conversionItem?.filter(el => el?.dimensionValue === selectDimension?.dimensionValue) : []
        };
      });
      setConversionList(filteredData);
    }
  }, [selectDimension]);

  useEffect(() => {
    if (selectDimension) {
      const defaultValue = (uniqueData || [])[0] || {};
      setSelectDimension({
        dimensionValue: defaultValue?.dimensionValue ?? 'Select channel group...',
        conversions: defaultValue?.conversions
      });
    }
  }, [conversionData]);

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
        return (
          <>{item?.currentName}</>
        )
      },
    },
    {
      text: 'Total Conversion',
      formatter: (_, item) => {
        return (
          <>{item?.totalConversions ? item?.totalConversions : 0}</>
        )
      },
    },
    {
      text: <>
        <div className='conversion-list-select'>
          <SearchSelect
            options={uniqueData || []}
            getOptionLabel={(opt) => opt.dimensionValue}
            getOptionValue={(opt) => opt.dimensionValue}
            value={selectDimension ?? []}
            menuPlacement="auto"
            menuPortalTarget={document.body}
            placeholder="Select channel group..."
            onChange={(obj) => {
              setSelectDimension(obj);
            }}
            formatOptionLabel={(option, { context }) => {
              const formattedLabel = formatLabel(option?.dimensionValue);
              if (context === "menu") {
                return (
                  <div className="project-item text-capitalize">
                    <span>{formattedLabel}</span>
                  </div>
                );
              }
              return (
                <OverlayTrigger key={option?.dimensionValue} overlay={<Tooltip className="url-tooltip text-capitalize" id="tooltip"> {formattedLabel} </Tooltip>} >
                  <div className="project-item text-capitalize"> <span>{formattedLabel}</span> </div>
                </OverlayTrigger>
              );
            }}
            maxMenuHeight={150}
          />
        </div>
      </>,
      formatter: (_, item) => {
        return (
          <>
            {item?.conversionItem[0]?.conversions ? item?.conversionItem[0]?.conversions : 0}
          </>
        )
      },
    },
  ];

  const tableId = 'conversion';
  const { pagination } = TablePagination(conversionList, tableId, 10);

  return (
    <>
      <div className="gtable conversion-table dropdown-table">
        <CustomTable
          bootstrap4
          keyField="id"
          data={conversionList || []}
          columns={columns}
          pagination={getPagination(conversionList, pagination)}
          loading={loading}
        />
      </div>
    </>
  )
}

export default ConversionTable
