import React from 'react';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, formatMoney, numericSortFunc } from '../../../../../../helper';
import ToolkitProvider  from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomToggleList from '../../../../../../components/table/custom-toggle-list';
import ReadMore from '../../../../../../components/read-more';

const CampaignsAdsTable = ({data,loading,setExpandData,setAdsDataList,getStatusColor}) => {
  const storedArrayList = localStorage.getItem('campaigns_ads');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleReturn = () => {
    setExpandData(false);
    setAdsDataList([]);
  }

  const columns = [
    {
      dataField: 'effective_status',
      text: <div className='ads-table-title'><div onClick={handleReturn} className='back-btn'><i className="ri-close-fill"></i></div> Status</div>,
      classes: 'ps-2',
      headerClasses:'ps-2',
      headerStyle: () => {
        return { width: '50px',minWidth:'50px' };
      },
      hidden: parsedArrayList?.effective_status === true ? true : false,
      formatter: (_, item) => {
        return (
          item?.effective_status ? <div className='text-center'>
            <svg xmlns="http://www.w3.org/2000/svg" width="22.925" height="22.925" viewBox="0 0 22.925 22.925">
              <g id="Icon_ion-ios-rocket" data-name="Icon ion-ios-rocket" transform="translate(0.716 11.473) rotate(-45)">
                <path id="Path_30878" data-name="Path 30878" d="M15.124.206A.161.161,0,0,0,15,.082C13.016-.4,8.423,1.328,5.935,3.816A10.755,10.755,0,0,0,4.726,5.245a4.5,4.5,0,0,0-2.189.274C.692,6.33.155,8.449,0,9.359a.327.327,0,0,0,.358.38l2.963-.325a6.588,6.588,0,0,0,.04.669.663.663,0,0,0,.194.406l1.147,1.147a.663.663,0,0,0,.406.194,6.575,6.575,0,0,0,.665.04l-.325,2.96a.327.327,0,0,0,.38.358c.91-.146,3.033-.683,3.84-2.528a4.521,4.521,0,0,0,.278-2.181,10.773,10.773,0,0,0,1.432-1.209c2.5-2.485,4.22-6.975,3.742-9.062ZM9.161,6.049a1.561,1.561,0,1,1,2.207,0A1.559,1.559,0,0,1,9.161,6.049Z" transform="translate(0 0)" fill={getStatusColor(item?.effective_status)} stroke="#000" strokeWidth="0.5"/>
                <path id="Path_30879" data-name="Path 30879" d="M3.369,1.773a1.386,1.386,0,0,1-.723.292A.983.983,0,0,1,1.513.933,1.359,1.359,0,0,1,1.8.213l0,0A.122.122,0,0,0,1.7,0,1.68,1.68,0,0,0,.72.48c-.658.658-.72,3.1-.72,3.1s2.444-.062,3.1-.72a1.669,1.669,0,0,0,.479-.983A.125.125,0,0,0,3.369,1.773Z" transform="translate(1.258 10.377)" fill="#FAD148" stroke="#000" strokeWidth="0.5"/>
              </g>
            </svg>
          </div> : '-'
        );
      },
    },
    {
      dataField: 'name',
      text: 'AD',
      hidden: parsedArrayList?.name === true ? true : false,
      formatter: (_, item,index) => {
        return (
          item?.name ? <div className='project-item top-ads-item'>
            {item?.thumbnail_url && <img className='profile-img' src={item?.thumbnail_url} alt="DM Cockpit"/>}
            <span><ReadMore text={item?.name?.replaceAll('_',' ')} maxLength={50} /> </span>
          </div> : '-'
        );
      },
    },
    {
      dataField: 'reach',
      text: 'reach',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.reach === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.reach ? formatMoney(item?.reach) : '0'}</span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.impressions === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.impressions ? formatMoney(item?.impressions) : '0'}</span>
        );
      },
    },
    {
      dataField: 'ctr',
      text: 'CTR',
      headerStyle: () => {
        return { minWidth: 100 };
      },  
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.ctr === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.ctr ? <>{formatCash(item?.ctr)} %</> : '0%' }</span>
        );
      },
    },
    {
      dataField: 'spend',
      text: 'Amount Spend',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.spend === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.spend ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.spend)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'cost_per_link_clicks',
      text: 'COST',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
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
      text: 'clicks',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.clicks === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.clicks ? formatMoney(item?.clicks) : '0' }</span>
        );
      },
    },
    {
      dataField: 'cpc',
      text: 'Avg. CPC',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.cpc === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpc ? <>{getSymbolFromCurrency(item?.account_currency)}{item?.cpc}</> : '0' }</span>
        );
      },
    },
    
    {
      dataField: 'cpm',
      text: 'CPM',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpm === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpm ? <>{formatCash(item?.cpm)}</> : '0' }</span>
        );
      },
    },
    {
      dataField: 'cpp',
      text: 'CPP',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.cpp === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpp ? <>{formatCash(item?.cpp)}</> : '0' }</span>
        );
      },
    },
  ];

  const tableId = 'campaigns_ads';
  const { pagination } = TablePagination(data, tableId,10);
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
                  <div className='ads-table-title'>
                    {/* <div onClick={handleReturn} className='back-btn'><i className="ri-arrow-left-circle-line"></i></div> */}
                    <h6 className='mb-0 text-uppercase'>SUMMARY</h6>
                  </div>
                </div>
                <div className='col-6'>
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                      <Dropdown.Menu className='analytics-dropdown-menu'>
                        <CustomToggleList 
                          {...props.columnToggleProps} 
                          tableId={tableId}
                          initialHiddenColumns={['cpc','cpm','cpp']}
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
                  pagination={pagination}
                  loading={loading}
                />
              </div>
            </div>
          </div>
          </>
        )}
      </ToolkitProvider>
    </>
  )
}

export default CampaignsAdsTable
