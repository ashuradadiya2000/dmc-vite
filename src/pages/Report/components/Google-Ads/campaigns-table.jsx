import moment from 'moment';
import getSymbolFromCurrency from 'currency-symbol-map';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../../components/table/table-pagination';
import { formatCash, getPagination, ReportLoadingMessage } from '../../../../helper';
import CustomTable from '../../../../components/table';
import { isVisible } from '../../data';

const CampaignsTable = ({ data, googleCurrency, currentItem, loading }) => {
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
          <span><i className="ri-checkbox-blank-circle-fill font-size-16 me-1" style={{ color: item?.status === "Removed" ? 'red' : item?.status === "Active" ? 'green' : '' }}></i>
            {item?.status ? item.status : '-'}
          </span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'Impressions',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'impressions'),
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
      hidden: !isVisible(currentItem?.tabs, 'clicks'),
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
      hidden: !isVisible(currentItem?.tabs, 'cost'),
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
      hidden: !isVisible(currentItem?.tabs, 'conv'),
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
      hidden: !isVisible(currentItem?.tabs, 'cost_per_conv'),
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
      hidden: !isVisible(currentItem?.tabs, 'cpc'),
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
      hidden: !isVisible(currentItem?.tabs, 'ctr'),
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
      hidden: !isVisible(currentItem?.tabs, 'cpm'),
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
    <>
      {loading ? <ReportLoadingMessage /> : googleCurrency ? <ToolkitProvider
        bootstrap4
        keyField="campaign_id"
        data={data || []}
        columns={columns}
        columnToggle
      >
        {
          props => (
            <div className="gtable">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(data, pagination)}
                loading={loading}
              />
            </div>
          )
        }
      </ToolkitProvider>
        : <div className='no-connected-project'>This project is not connect with Google ADS.</div>}
    </>
  )
}

export default CampaignsTable
