import React from 'react';
import { Dropdown} from 'react-bootstrap';
import CustomTable from '../../../../../components/table';
import moment from 'moment';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, getPagination } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import CustomToggleList from '../../../../../components/table/custom-toggle-list';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import SearchSelect from '../../../../../components/select';
const CampaignsTable = ({ data, campaignsLoading, googleCurrency, handleFilterChange, selectStatus, statusList }) => {
  const storedArrayList = localStorage.getItem('campaign_data');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: 'name',
      text: 'Name',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      hidden: parsedArrayList?.name === true ? true : false,
      headerStyle: () => {
        return { minWidth: 250 };
      },
      formatter: (_, item) => {
        return (
          <div className='title-list text-nowrap'>
            <span>{item?.campaign_name}</span>
          </div>
        );
      },
    },
    {
      dataField: 'start_date',
      text: 'Updated',
      sort: true,
      hidden: parsedArrayList?.start_date === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          item?.start_date ? <>{moment(item?.start_date).format("DD MMM YYYY")}</> : '-'
        );
      },
    },
    {
      dataField: 'status',
      text: 'Status',
      sort: true,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      hidden: parsedArrayList?.status === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>
            {/* {item?.status === "Paused" ? <i className="ri-pause-circle-fill font-size-18 me-1"></i> : ''}
            {item?.status === "Removed" ? <i className="ri-close-circle-fill font-size-18 me-1" style={{ color: 'red' }}></i> : ''}
            {item?.status === "Active" ? <i className="ri-checkbox-blank-circle-fill font-size-18 me-1" style={{ color: 'green' }}></i> : ''} */}
            <i className="ri-checkbox-blank-circle-fill font-size-16 me-1" style={{ color: item?.status === "Removed" ? 'red' : item?.status === "Active" ? 'green' : '' }}></i>
            {item?.status ? item.status : '-'}
          </span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'Impressions',
      sort: true,
      hidden: parsedArrayList?.impressions === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          item?.impressions
        );
      },
    },
    {
      dataField: 'clicks',
      text: 'Clicks',
      sort: true,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      hidden: parsedArrayList?.clicks === true ? true : false,
      formatter: (_, item) => {
        return (
          item?.clicks
        );
      },
    },
    {
      dataField: 'cost',
      text: 'Cost',
      sort: true,
      hidden: parsedArrayList?.cost === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <>
            {getSymbolFromCurrency(googleCurrency)}{item?.cost?.toFixed(2)}
          </>
        );
      },
    },
    {
      dataField: 'conv',
      text: 'Conv.',
      sort: true,
      hidden: parsedArrayList?.conv === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          item?.conv
        );
      },
    },
    {
      dataField: 'cost_per_conv',
      text: 'Cost/Conv.',
      sort: true,
      hidden: parsedArrayList?.cost_per_conv === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <>
            {getSymbolFromCurrency(googleCurrency)}{item?.cost_per_conv?.toFixed(2)}
          </>
        );
      },
    },
    {
      dataField: 'cpc',
      text: 'avg. CPC',
      sort: true,
      hidden: parsedArrayList?.cpc === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{getSymbolFromCurrency(googleCurrency)} {item?.cpc?.toFixed(2)}</span>
        );
      },
    },
    {
      dataField: 'ctr',
      text: 'CTR',
      sort: true,
      hidden: parsedArrayList?.ctr === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.ctr?.toFixed(2)} %</span>
        );
      },
    },
    {
      dataField: 'cpm',
      text: 'CPM',
      sort: true,
      hidden: parsedArrayList?.cpm === false ? false : true,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{formatCash(item?.cpm?.toFixed(2))}</span>
        );
      },
    },
  ];

  const tableId = 'campaign_data';
  const { pagination } = TablePagination(data, tableId, 10);
  
  return (
    <ToolkitProvider
      bootstrap4
      keyField="campaign_id"
      data={data || []}
      columns={columns}
      columnToggle
    >
      {
        props => (
          <>
            <div className='row mb-3 g-3 align-items-end'>
              <div className='col-sm-6'>
                <p className='mb-2'><i className="ri-filter-2-fill"></i> Filter by campaign status</p>
                <div className='status-select-box ga4-dropdown'>
                  <SearchSelect
                    options={statusList || ""}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.label}
                    value={selectStatus ?? ''}
                    placeholder="Select Status"
                    onChange={handleFilterChange}
                  />
                </div>
              </div>
              <div className='col-sm-6'>
                <Dropdown className="status-dropdown text-end" autoClose="outside">
                  <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                  <Dropdown.Menu className='analytics-dropdown-menu'>
                    <CustomToggleList
                      {...props.columnToggleProps}
                      tableId={tableId}
                      initialHiddenColumns={['cpm']}
                      main_dashboard={true}
                    />
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
            <CustomTable
              {...props.baseProps}
              pagination={getPagination(data, pagination)}
              loading={campaignsLoading}
            />
          </>
        )
      }
    </ToolkitProvider>
  )
}

export default CampaignsTable
