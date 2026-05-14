import React from 'react';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, formatMoney } from '../../../../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomToggleList from '../../../../../../components/table/custom-toggle-list';
import ReadMore from '../../../../../../components/read-more';
import staticData from '../../json/engagement-table-data.json'; // Adjust the path accordingly

const EngagementTable = () => {
  const loading = false; // Assuming you won't have a loading state for static data
  const data = staticData; // Use the static data here

  const storedArrayList = localStorage.getItem('top_ads');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: 'name',
      text: 'AD',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '300px', minWidth: '300px' };
      },
      hidden: parsedArrayList?.name === true ? true : false,
      formatter: (_, item, index) => {
        return (
          item?.name ? <div className={`project-item top-ads-item list_${index}`}>
            <span className='trophy-img'></span>
            {item?.thumbnail_url && <img className='profile-img' src={item?.thumbnail_url} alt="DM Cockpit" />}
            <span><ReadMore text={item?.name?.replaceAll('_', ' ')} maxLength={50} /></span>
          </div> : '-'
        );
      },
    },
    {
      dataField: 'campaign_name',
      text: 'Campaign',
      hidden: parsedArrayList?.campaign_name === true ? true : false,
      headerStyle: () => {
        return { width: '300px', minWidth: '300px' };
      },
      formatter: (_, item) => {
        return (
          item?.campaign_name ? <ReadMore text={item?.campaign_name} maxLength={50} /> : '-'
        );
      },
    },
    {
      dataField: 'adset_name',
      text: 'ADSET',
      hidden: parsedArrayList?.adset_name === true ? true : false,
      headerStyle: () => {
        return { width: '300px', minWidth: '300px' };
      },
      formatter: (_, item) => {
        return (
          item?.adset_name ? <ReadMore text={item?.adset_name} maxLength={50} /> : '-'
        );
      },
    },
    {
      dataField: 'reach',
      text: 'Reach',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.reach === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.reach ? formatMoney(item?.reach) : '0'}</span>
        );
      },
    },
    {
      dataField: 'cost_per_link_clicks',
      text: 'Cost',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cost_per_link_clicks === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.cost_per_link_clicks ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.cost_per_link_clicks)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'clicks',
      text: 'Clicks',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.clicks === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.clicks ? formatMoney(item?.clicks) : '0'}</span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'Impressions',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.impressions === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.impressions ? formatMoney(item?.impressions) : '0'}</span>
        );
      },
    },
    {
      dataField: 'cpc',
      text: 'Avg. CPC',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpc === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.cpc ? <>{getSymbolFromCurrency(item?.account_currency)}{item?.cpc}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'ctr',
      text: 'CTR',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.ctr === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.ctr ? <>{formatCash(item?.ctr)} %</> : '0%'}</span>
        );
      },
    },
    {
      dataField: 'spend',
      text: 'Amount Spend',
      hidden: parsedArrayList?.spend === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.spend ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.spend)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'cpm',
      text: 'CPM',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpm === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpm ? <>{formatCash(item?.cpm)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'cpp',
      text: 'CPP',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpp === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpp ? <>{formatCash(item?.cpp)}</> : '0'}</span>
        );
      },
    },
  ];

  const tableId = 'top_ads';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        columnToggle
      >
        {props => (
          <>
            <div className='mb-0 card'>
              <div className='title-text text-capitalize py-2'>
                <div className='row align-items-center'>
                  <div className='col-6'>
                    <h6 className='mb-0 text-uppercase'>ADS WITH HIGHEST ENGAGEMENT</h6>
                  </div>
                  <div className='col-6'>
                    <Dropdown className="status-dropdown text-end" autoClose="outside">
                      <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'>
                        <i className="ri-layout-grid-line font-size-14 me-1"></i> Columns
                      </Dropdown.Toggle>
                      <Dropdown.Menu className='analytics-dropdown-menu'>
                        <CustomToggleList 
                          {...props.columnToggleProps} 
                          tableId={tableId}
                          initialHiddenColumns={['spend', 'cpm', 'cpp']}
                        />
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
              </div>
              <div className='card-body p-3'>
                <div className="gtable audit-table-list">
                  <CustomTable 
                    {...props.baseProps} 
                    pagination={data?.length > 10 ? pagination : ''}
                    loading={loading}
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </ToolkitProvider>
    </>
  );
}

export default EngagementTable;
