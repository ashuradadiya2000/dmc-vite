import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import getSymbolFromCurrency from 'currency-symbol-map'
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import { formatCash, getPagination, ReportLoadingMessage } from '../../../../helper';
import { isVisible } from '../../data';

const KeywordTable = ({ data, googleCurrency, loading, currentItem }) => {
  const storedArrayList = localStorage.getItem('listkeyword');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: 'keyword',
      text: 'Keyword',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      hidden: parsedArrayList?.keyword === true ? true : false,
      headerStyle: () => {
        return { minWidth: 200 };
      },
      formatter: (_, item) => {
        return (
          <span className='tooltip-title-block'>
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.keyword}</Tooltip>}
            >
              <>
                <i className="ri-checkbox-blank-circle-fill font-size-16 me-1" style={{ color: item?.status === "ENABLED" ? 'green' : item?.status === "PAUSED" ? 'gray' : '' }}></i>
                <div className='title-list keyword-title'>{item?.keyword}</div>
              </>
            </OverlayTrigger>
          </span>
        );
      },
    },
    {
      dataField: 'match_type',
      text: 'Match Type',
      sort: true,
      hidden: parsedArrayList?.match_type === true ? true : false,
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.match_type}</span>
        );
      },
    },
    {
      dataField: 'campaign_name',
      text: 'campaign',
      sort: true,
      hidden: parsedArrayList?.campaign_name === true ? true : false,
      headerStyle: () => {
        return { minWidth: 200 };
      },
      formatter: (_, item) => {
        return (
          <span className='tooltip-title-block'>
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.campaign_name}</Tooltip>}
            >
              <div className='title-list'>{item?.campaign_name}</div>
            </OverlayTrigger>
          </span>
        );
      },
    },
    {
      dataField: 'ad_group_name',
      text: 'Ad group',
      sort: true,
      hidden: parsedArrayList?.ad_group_name === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          <span className='tooltip-title-block'>
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.ad_group_name}</Tooltip>}
            >
              <div className='title-list'>{item?.ad_group_name}</div>
            </OverlayTrigger>
          </span>
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'Impression',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'impressions'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.impressions}</span>
        );
      },
    },
    {
      dataField: 'clicks',
      text: 'Click',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'clicks'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.clicks}</span>
        );
      },
    },
    {
      dataField: 'cost',
      text: 'cost',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'cost'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{getSymbolFromCurrency(googleCurrency)} {item?.cost}</span>
        );
      },
    },
    {
      dataField: 'conversions',
      text: 'Conv.',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'conversions'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.conversions}</span>
        );
      },
    },
    {
      dataField: 'cost_per_conversion',
      text: 'Cost/Conv.',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'cost_per_conversion'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{getSymbolFromCurrency(googleCurrency)} {item?.cost_per_conversion}</span>
        );
      },
    },
    {
      dataField: 'avg_cpc',
      text: 'Avg. CPC',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'avg_cpc'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{getSymbolFromCurrency(googleCurrency)} {item?.avg_cpc}</span>
        );
      },
    },
    {
      dataField: 'avg_cpv',
      text: 'avg. CPV',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'avg_cpv'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{getSymbolFromCurrency(googleCurrency)} {item?.avg_cpv}</span>
        );
      },
    },
    {
      dataField: 'avg_cpm',
      text: 'Avg. CPM',
      sort: true,
      hidden: !isVisible(currentItem?.tabs, 'avg_cpm'),
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{formatCash(item?.avg_cpm?.toFixed(2))}</span>
        );
      },
    }
  ];

  const tableId = 'list_keyword';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <>
      {loading ? <ReportLoadingMessage /> : googleCurrency ?
        <ToolkitProvider
          bootstrap4
          keyField="id"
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

export default KeywordTable
