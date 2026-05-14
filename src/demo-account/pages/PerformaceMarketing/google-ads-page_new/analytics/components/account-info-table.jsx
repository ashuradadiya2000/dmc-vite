import React, { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import Selectbox from '../../../../Backlink/components/details/selectbox';

const AccountInfoTable = ({ data, loading, GoogleStoreCredentials, setAccountList, setAccountInfo, allAccountData }) => {
  const { SearchBar } = Search;
  const [hiddenSelectStatus, setHiddenSelectStatus] = useState([{ value: 'ENABLED', label: "Active" }]);

  const handleItemClick = (item) => {
    GoogleStoreCredentials(item);
    setAccountList(item);
  };

  const hiddenStatusList = [
    { value: 'ENABLED', label: "Active" },
    { value: true, label: "Hidden" },
    { value: 'CANCELED', label: "Canceled" },
  ];

  const applyFilters = (statusFilter) => {
    var filterData = [];

    const [statusFilter1, statusFilter2, statusFilter3] = statusFilter || [];
    if (statusFilter2?.value === true && statusFilter3?.value === "CANCELED" || statusFilter2?.value === "CANCELED" && statusFilter3?.value === true) {
      const filterList = allAccountData?.filter(el => {
        const isHiddenMatch = (el?.hidden === statusFilter2?.value || el?.hidden === statusFilter3?.value);
        const isStatusMatch = el?.status === statusFilter1?.value || (el?.status === statusFilter3?.value || el?.status === statusFilter2?.value);
        return isHiddenMatch || isStatusMatch;
      });
      filterData.push(...filterList);
    } else if (statusFilter2?.value === true) {
      const filterList = allAccountData?.filter(el => {
        const isStatusMatch = (statusFilter1?.value === "ENABLED" || statusFilter2?.value === true)
          ? el?.status === statusFilter1?.value || el?.status === statusFilter2?.value
          : true;
        return isStatusMatch;
      });
      filterData.push(...filterList);
    } else if (statusFilter2?.value === "CANCELED") {
      const filterList = allAccountData?.filter(el => {
        const isHiddenMatch = el?.hidden === false;
        const isStatusMatch = el?.status === statusFilter1?.value || el?.status === statusFilter2?.value;
        return isHiddenMatch && isStatusMatch;
      });
      filterData.push(...filterList);
    } else {
      const filterList = allAccountData?.filter(el => {
        const isStatusMatch = el?.hidden === false && el?.status === statusFilter1?.value;
        return isStatusMatch;
      });
      filterData.push(...filterList);
    }
    setAccountInfo(filterData);
  };

  useEffect(() => {
    const [statusFilter1, statusFilter2, statusFilter3] = hiddenSelectStatus || [];
    if (statusFilter1?.value === "ENABLED" && !statusFilter2 && !statusFilter3) {
      const filterList = allAccountData?.filter(el => el?.hidden === false && el?.status === "ENABLED");
      setAccountInfo(filterList);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hiddenSelectStatus, allAccountData]);

  const handleHiddenFilter = (selectedOptions) => {
    const updatedSelection = selectedOptions.some(item => item.value === 'ENABLED')
      ? selectedOptions
      : [...selectedOptions, { value: 'ENABLED', label: 'Active' }];
    setHiddenSelectStatus(updatedSelection);
    applyFilters(selectedOptions);
  };

  const columns = [
    {
      dataField: 'description',
      text: 'Account Name',
      sort: true,
      formatter: (_, item) => {
        return (
          <span className="text-capitalize" onClick={() => handleItemClick(item)} style={{ cursor: 'pointer' }}>
            {item?.description}
          </span>
        );
      },
    },
    {
      dataField: 'customer_id',
      text: 'Customer id',
      sort: true,
      headerStyle: () => {
        return { width: 170 };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.customer_id ? item?.customer_id : '-'}
          </>
        );
      },
    },
    {
      dataField: 'status',
      text: 'Status',
      headerStyle: () => {
        return { width: 170 };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.status ? item?.status : '-'}
          </>
        );
      },
    },
  ];

  const tableId = 'account_info';
  const { pagination } = TablePagination(data, tableId, 10);

  const rowClasses = (row) => {
    if (row?.hidden == true) {
      return 'disabled-td';
    }
    return '';
  };
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {props => (
          <>
            <div className='row g-3 mb-3'>
              <div className='col-md-6'>
                <label className='form-label'>Account Name</label>
                <div className='searchbar-block'>
                  <SearchBar
                    {...props.searchProps}
                  />
                </div>
              </div>
              <div className='col-md-6'>
                <div className='account-status-select-box'>
                  <label className='form-label'>Account Status</label>
                  <Selectbox
                    options={hiddenStatusList || []}
                    placeholder="Select Account Status"
                    value={hiddenSelectStatus ?? ''}
                    onChange={(item) => handleHiddenFilter(item)}
                    isOptionDisabled={(option) => option.value === 'ENABLED'}
                  />
                </div>
              </div>
            </div>
            <CustomTable
              {...props.baseProps}
              rowClasses={rowClasses}
              pagination={data?.length > 10 ? pagination : ''}
              loading={loading}
            />
          </>
        )}
      </ToolkitProvider>
    </>
  )
}

export default AccountInfoTable
