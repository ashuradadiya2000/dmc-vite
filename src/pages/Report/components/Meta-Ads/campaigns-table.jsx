import { useState } from 'react';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, formatMoney, getOrderedColumns, getPagination, numericSortFunc } from '../../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CampaignsAdsTable from '../../../PerformaceMarketing/facebook-page/analytics/components/campaigns-ads-table';
import { isVisible } from '../../data';

const CampaignsTable = ({ data, loading, currentItem }) => {
  const [expandData, setExpandData] = useState(false);
  const [adsDataList, setAdsDataList] = useState([]);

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

  const columns = [
    {
      dataField: 'effective_status',
      text: 'Status',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: !isVisible(currentItem?.tabs, 'effective_status'),
      formatter: (_, item) => {
        return (
          item?.effective_status ? <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="22.925" height="22.925" viewBox="0 0 22.925 22.925">
              <g id="Icon_ion-ios-rocket" data-name="Icon ion-ios-rocket" transform="translate(0.716 11.473) rotate(-45)">
                <path id="Path_30878" data-name="Path 30878" d="M15.124.206A.161.161,0,0,0,15,.082C13.016-.4,8.423,1.328,5.935,3.816A10.755,10.755,0,0,0,4.726,5.245a4.5,4.5,0,0,0-2.189.274C.692,6.33.155,8.449,0,9.359a.327.327,0,0,0,.358.38l2.963-.325a6.588,6.588,0,0,0,.04.669.663.663,0,0,0,.194.406l1.147,1.147a.663.663,0,0,0,.406.194,6.575,6.575,0,0,0,.665.04l-.325,2.96a.327.327,0,0,0,.38.358c.91-.146,3.033-.683,3.84-2.528a4.521,4.521,0,0,0,.278-2.181,10.773,10.773,0,0,0,1.432-1.209c2.5-2.485,4.22-6.975,3.742-9.062ZM9.161,6.049a1.561,1.561,0,1,1,2.207,0A1.559,1.559,0,0,1,9.161,6.049Z" transform="translate(0 0)" fill={getStatusColor(item?.effective_status)} stroke="#000" strokeWidth="0.5" />
                <path id="Path_30879" data-name="Path 30879" d="M3.369,1.773a1.386,1.386,0,0,1-.723.292A.983.983,0,0,1,1.513.933,1.359,1.359,0,0,1,1.8.213l0,0A.122.122,0,0,0,1.7,0,1.68,1.68,0,0,0,.72.48c-.658.658-.72,3.1-.72,3.1s2.444-.062,3.1-.72a1.669,1.669,0,0,0,.479-.983A.125.125,0,0,0,3.369,1.773Z" transform="translate(1.258 10.377)" fill="#FAD148" stroke="#000" strokeWidth="0.5" />
              </g>
            </svg>
          </div> : '-'
        );
      },
    },
    {
      dataField: 'name',
      text: 'Campaign Name',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      headerStyle: () => {
        return { width: '350px', minWidth: '350px' };
      },
      // hidden: !isVisible(currentItem?.tabs, 'name'),
      formatter: (_, item) => {
        return (
          item?.name ? <div className='project-item'>
            <span style={{ whiteSpace: 'pre-line' }}>{item?.name?.replaceAll('_', ' ')} </span></div> : ''
        );
      },
    },
    {
      dataField: 'budget_value',
      text: 'budget',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'budget_value'),
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <div className='text-with-tooltip'>
            {item?.budget_value ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.budget_value)}</> : '0'}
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
      hidden: !isVisible(currentItem?.tabs, 'reach'),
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
      hidden: !isVisible(currentItem?.tabs, 'impressions'),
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
      hidden: !isVisible(currentItem?.tabs, 'spend'),
      formatter: (_, item) => {
        return (
          <span>{item?.spend ? <>{getSymbolFromCurrency(item?.account_currency)}{formatMoney(item?.spend)}</> : '0'}</span>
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
      hidden: !isVisible(currentItem?.tabs, 'clicks'),
      formatter: (_, item) => {
        return (
          <span>{item?.clicks ? formatMoney(item?.clicks) : '0'}</span>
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
      hidden: !isVisible(currentItem?.tabs, 'cpc'),
      formatter: (_, item) => {
        return (
          <span>{item?.cpc ? <>{getSymbolFromCurrency(item?.account_currency)}{item?.cpc}</> : '0'}</span>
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
      hidden: !isVisible(currentItem?.tabs, 'cpm'),
      formatter: (_, item) => {
        return (
          <span>{item?.cpm ? <>{formatCash(item?.cpm)}</> : '0'}</span>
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
      hidden: !isVisible(currentItem?.tabs, 'ctr'),
      formatter: (_, item) => {
        return (
          <span>{item?.ctr ? <>{formatCash(item?.ctr)} %</> : '0%'}</span>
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
      hidden: !isVisible(currentItem?.tabs, 'cpp'),
      formatter: (_, item) => {
        return (
          <span>{item?.cpp ? <>{formatCash(item?.cpp)}</> : '0'}</span>
        );
      },
    },
    {
      dataField: 'link_clicks',
      text: 'Link Clicks',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: !isVisible(currentItem?.tabs, 'link_clicks'),
      formatter: (_, item) => {
        return (
          <span>{item?.link_clicks ? formatMoney(item?.link_clicks) : '0'}</span>
        );
      },
    },
  ];

  const uniqueActionTypes = new Set(data && data?.flatMap(item => item?.actions?.map(ele => ele?.action_type?.replaceAll(' ', '_').toLowerCase())));
  const actionTypeInUniqueList = [...uniqueActionTypes];

  if (data?.length > 0) {
    data?.forEach((item, index) => {
      item?.actions?.filter(item => item?.action_type === "Lead")?.map((ele, actionIndex) => {
        const field = actionTypeInUniqueList?.find(el => el === ele?.action_type?.replaceAll(' ', '_').toLowerCase());
        if (field && !columns?.find((item) => item?.dataField === field)) {
          columns.push({
            dataField: field,
            text: ele?.action_type || `Action ${actionIndex + 1}`,
            // hidden: parsedArrayList[field] === false ? false : true,
            hidden: !isVisible(currentItem?.tabs, field),
            formatter: (_, item) => {
              const actionData = item?.actions?.find(el => el?.action_type?.replaceAll(' ', '_').toLowerCase() === ele?.action_type?.replaceAll(' ', '_').toLowerCase());
              if (actionData) {
                return (
                  <div className='text-with-tooltip'>
                    {actionData?.value ? actionData?.value : '-'}
                    <span>CPR: {getSymbolFromCurrency(item?.account_currency)}{actionData?.cost}</span>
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

  // Step 1: Get sorting parameters
  const sortField = currentItem?.sort_by ?? '';
  const sortOrder = currentItem?.sort_mode ?? '';

  // Step 2: Sort the data manually
  const sortedData = [...(data || [])].sort((a, b) => {
    if (!sortField) return 0;

    const aVal = a[sortField];
    const bVal = b[sortField];

    if (aVal === bVal) return 0;

    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else if (sortOrder === 'desc') {
      return aVal < bVal ? 1 : -1;
    }

    return 0;
  });
  const tableId = 'fa_campaigns';
  const tableData = sortedData?.slice(0, currentItem?.row_limit || 10);
  const { pagination } = TablePagination(tableData, tableId, 10);

  const orderedColumns = getOrderedColumns({ columns, currentItem, staticColumns: ['name'] });

  // const defaultSorted = [{
  //   dataField: currentItem?.sort_by ?? '',
  //   order: currentItem?.sort_mode ?? ''
  // }];
  return (
    <>

      {expandData ? <CampaignsAdsTable data={adsDataList} loading={loading} setExpandData={setExpandData} setAdsDataList={setAdsDataList} getStatusColor={getStatusColor} currentItem={currentItem} reportData={true} /> : (
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={tableData}
          columns={orderedColumns}
          columnToggle
        >
          {props => (
            <>
              <div className='mb-0 card'>
                <div className='title-text text-capitalize'>
                  <h6 className='mb-0 text-uppercase'>SUMMARY</h6>
                </div>
                <div className='card-body p-3'>
                  <div className="gtable audit-table-list">
                    <CustomTable
                      {...props.baseProps}
                      // defaultSorted={defaultSorted}
                      pagination={getPagination(tableData, pagination)}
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
  )
}

export default CampaignsTable
