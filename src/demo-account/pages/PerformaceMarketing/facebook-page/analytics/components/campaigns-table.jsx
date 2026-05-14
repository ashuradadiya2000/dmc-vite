import React, { useState } from 'react';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, formatMoney, numericSortFunc } from '../../../../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomToggleList from '../../../../../../components/table/custom-toggle-list';
import CampaignsAdsTable from './campaigns-ads-table';
import campaignsData from '../../json/campaigns-table-data.json'; // Import your static data

const CampaignsTable = ({ loading }) => {
  const [expandData, setExpandData] = useState(false);
  const [adsDataList, setAdsDataList] = useState([]);
  const storedArrayList = localStorage.getItem('fa_campaigns');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleExpand = (item) => {
    if (item?.length > 0) {
      setExpandData(true);
      setAdsDataList(item);
      localStorage.removeItem('fa_campaigns');
    }
  };
  const getStatusColor = (status) => ({
    'ACTIVE': '#4CAF50',
    'PAUSED': '#FFC107',
    'DELETED': '#F44336',
    'PENDING_REVIEW': '#2196F3',
    'DISAPPROVED': '#FF5722',
    'PREAPPROVED': '#8BC34A',
    'PENDING_BILLING_INFO': '#FF9800',
    'CAMPAIGN_PAUSED': '#9E9E9E',
    'ARCHIVED': '#607D8B',
    'ADSET_PAUSED': '#E91E63',
    'IN_PROCESS': '#00BCD4',
    'WITH_ISSUES': '#795548',
  }[status] || 'grey');
  const data = campaignsData.campaigns;

  const columns = [
    {
      dataField: 'effective_status',
      text: 'Status',
      classes: 'ps-3',
      headerClasses:'ps-3',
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
      text: 'Campaign Name',
      headerStyle: () => {
        return { width: '450px',minWidth:'450px' };
      },
      hidden: parsedArrayList?.name === true ? true : false,
      formatter: (_, item) => {
        return (
          item?.name ? <div className='project-item' onClick={() => handleExpand(item?.ads)}>
            <span className='blue' style={{whiteSpace:'pre-line'}}>{item?.name?.replaceAll('_',' ')} </span></div> : ''
        );
      },
    },
    {
      dataField: 'budget_value',
      text: 'budget',
      sort: true,
      hidden: parsedArrayList?.budget_value === true ? true : false,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <div className='text-with-tooltip'>
           ₹{item?.budget_value ? <>{getSymbolFromCurrency(item?.account_currency)}{item?.budget_value}</> : '0'}
              <span>{item?.budget_name ? item?.budget_name : ''}</span>
          </div>
        );
      },
    },
    {
      dataField: 'reach',
      text: 'reach',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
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
      dataField: 'impressions',
      text: 'impressions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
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
      dataField: 'spend',
      text: 'Amount Spend',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      hidden: parsedArrayList?.spend === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>₹{item?.spend ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.spend)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'clicks',
      text: 'clicks',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.clicks === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.clicks ? formatMoney(item?.clicks) : '0' }</span>
        );
      },
    },
    {
      dataField: 'cpc',
      text: 'CPC',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpc === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>₹{item?.cpc ? <>{getSymbolFromCurrency(item?.account_currency)}{item?.cpc}</> : '0' }</span>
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
      dataField: 'ctr',
      text: 'CTR',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },  
      hidden: parsedArrayList?.ctr === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.ctr ? <>{formatCash(item?.ctr)} %</> : '0%' }</span>
        );
      },
    },
    {
      dataField: 'cpp',
      text: 'CPP',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: parsedArrayList?.cpp === false ? false : true,
      formatter: (_, item) => {
        return (
          <span>{item?.cpp ? <>{formatCash(item?.cpp)}</> : '0' }</span>
        );
      },
    },
  ];

  const uniqueActionTypes = new Set(data && data?.flatMap(item => item?.actions?.map(ele => ele?.action_type?.replaceAll(' ', '_').toLowerCase())));
  const actionTypeInUniqueList = [...uniqueActionTypes];

  if (data) {
    data?.forEach((item, index) => {
      item?.actions?.map((ele, actionIndex) => {
        const field = actionTypeInUniqueList?.find(el => el === ele?.action_type?.replaceAll(' ', '_').toLowerCase());
        if (field && !columns?.find((item) => item?.dataField === field)) {
          columns.push({
            dataField: field,
            text: ele?.action_type || `Action ${actionIndex + 1}`,
            hidden: parsedArrayList[field] === false ? false : true,
            formatter: (_, item) => {
              const actionData = item?.actions[actionIndex];
              if (actionData) {
                return (
                  <div className='text-with-tooltip'>
                    {actionData?.value ? actionData?.value : '-'}
                    <span>CPR: ₹{getSymbolFromCurrency(item?.account_currency)}{actionData?.cost}</span>
                  </div>
                );
              } else {
                return '-';
              }
            },
          });
        }
      });
    });
  }
  
  const uniqueRemoved = actionTypeInUniqueList;


  const tableId = 'fa_campaigns';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <>
      {expandData ? (
        <CampaignsAdsTable
          data={adsDataList}
          loading={loading}
          setExpandData={setExpandData}
          setAdsDataList={setAdsDataList}
          getStatusColor={getStatusColor}
        />
      ) : (
        <ToolkitProvider bootstrap4 keyField="id" data={data || []} columns={columns} columnToggle>
          {props => (
            <>
              <div className="mb-0 card">
                <div className="title-text text-capitalize py-2">
                  <div className="row align-items-center">
                    <div className="col-6">
                      <h6 className="mb-0 text-uppercase">SUMMARY</h6>
                    </div>
                    <div className="col-6">
                      <Dropdown className="status-dropdown text-end" autoClose="outside">
                        <Dropdown.Toggle id="analytics-dropdown" className="btn-sm">
                          <i className="ri-layout-grid-line font-size-14 me-1"></i> Columns
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="analytics-dropdown-menu">
                          <CustomToggleList
                            {...props.columnToggleProps}
                            tableId={tableId}
                            initialHiddenColumns={['cpm', 'ctr', 'cpp', ...uniqueRemoved]}
                          />
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  </div>
                </div>
                <div className="card-body p-3">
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
      )}
    </>
  );
};

export default CampaignsTable;