import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatCash, formatMoney, getOrderedColumns, getPagination } from '../../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../components/read-more';
import { isVisible } from '../../data';

const ReportsTable = ({ data, loading, currentItem }) => {
  const columns = [
    {
      dataField: 'name',
      text: 'AD',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '300px', minWidth: '300px' };
      },
      hidden: !isVisible(currentItem?.tabs, 'name'),
      formatter: (_, item, index) => {
        return (
          item?.name ? <div className={`project-item top-ads-item list_${index}`}>
            <span className='trophy-img'></span>
            {item?.thumbnail_url && <img className='profile-img' src={item?.thumbnail_url} alt="DM Cockpit" />}
            <span> <ReadMore text={item?.name?.replaceAll('_', ' ')} maxLength={50} /></span>
          </div> : '-'
        );
      },
    },
    {
      dataField: 'campaign_name',
      text: 'Campaign',
      hidden: !isVisible(currentItem?.tabs, 'campaign_name'),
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
      hidden: !isVisible(currentItem?.tabs, 'adset_name'),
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
      text: 'reach',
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
      dataField: 'cost_per_link_clicks',
      text: 'COST',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      hidden: !isVisible(currentItem?.tabs, 'cost_per_link_clicks'),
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
      hidden: !isVisible(currentItem?.tabs, 'clicks'),
      formatter: (_, item) => {
        return (
          <span>{item?.clicks ? formatMoney(item?.clicks) : '0'}</span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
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
      dataField: 'cpc',
      text: 'Avg. CPC',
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
      dataField: 'ctr',
      text: 'CTR',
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
      dataField: 'spend',
      text: 'Amount Spend',
      hidden: !isVisible(currentItem?.tabs, 'spend'),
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
      hidden: !isVisible(currentItem?.tabs, 'cpm'),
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
      hidden: !isVisible(currentItem?.tabs, 'cpp'),
      formatter: (_, item) => {
        return (
          <span>{item?.cpp ? <>{formatCash(item?.cpp)}</> : '0'}</span>
        );
      },
    },
  ];

  const tableId = 'top_ads';
  const { pagination } = TablePagination(data, tableId, 10);

  const defaultSorted = [{
    dataField: currentItem?.sort_by ?? '',
    order: currentItem?.sort_mode ?? ''
  }];

  const orderedColumns = getOrderedColumns({ columns, currentItem, staticColumns: ['name'] });
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data?.slice(0, currentItem?.row_limit) || []}
        columns={orderedColumns}
        columnToggle
      >
        {props => (
          <>
            <div className='mb-0 card'>
              <div className='title-text text-capitalize'>
                <h6 className='mb-0 text-uppercase'>ADS WITH HIGHEST ENGAGEMENT</h6>
              </div>
              <div className='card-body p-3'>
                <div className="gtable audit-table-list">
                  <CustomTable
                    {...props.baseProps}
                    defaultSorted={defaultSorted}
                    pagination={getPagination(data?.slice(0, currentItem?.row_limit), pagination)}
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

export default ReportsTable
