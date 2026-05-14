import React from 'react';
import { Dropdown, OverlayTrigger, Tooltip } from 'react-bootstrap';
import CustomTable from '../../../../../components/table';
import getSymbolFromCurrency from 'currency-symbol-map'
import { formatCash, getPagination } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import CustomToggleList from '../../../../../components/table/custom-toggle-list';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import SearchSelect from '../../../../../components/select';

const KeywordTable = ({ data, keywordLoading, googleCurrency, keywordStatusList, handleKeywordFilter, selectKeywordStatus }) => {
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
      hidden: parsedArrayList?.impressions === true ? true : false,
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
      hidden: parsedArrayList?.clicks === true ? true : false,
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
      hidden: parsedArrayList?.cost === true ? true : false,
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
      hidden: parsedArrayList?.conversions === true ? true : false,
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
      hidden: parsedArrayList?.cost_per_conversion === true ? true : false,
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
      text: 'Avg CPC',
      sort: true,
      hidden: parsedArrayList?.avg_cpc === true ? true : false,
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
      hidden: parsedArrayList?.avg_cpv === true ? true : false,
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
      hidden: parsedArrayList?.avg_cpm === false ? false : true,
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

  const defaultSorted = [{
    dataField: 'impressions',
    order: 'desc'
  }];

  const tableId = 'list_keyword';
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
        {
          props => (
            <>
              <div className='row mb-3 g-3 align-items-end'>
                <div className='col-sm-6'>
                  <p className='mb-2'><i className="ri-filter-2-fill"></i> Filter by keywords status</p>
                  <div className='keyword-select-box'>
                    <div className='status-select-box ga4-dropdown'>
                      <SearchSelect
                        options={keywordStatusList || ""}
                        getOptionLabel={(opt) => opt.label}
                        getOptionValue={(opt) => opt.label}
                        value={selectKeywordStatus ?? ''}
                        placeholder="Select Status"
                        onChange={handleKeywordFilter}
                      />
                    </div>
                    {data ? <span className='total-count'>({data ? data?.length : ''})</span> : ''}
                  </div>
                </div>
                <div className='col-sm-6'>
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={tableId}
                        initialHiddenColumns={['avg_cpm']}
                        main_dashboard={true}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <CustomTable
                {...props.baseProps}
                defaultSorted={defaultSorted}
                pagination={getPagination(data, pagination)}
                loading={keywordLoading}
              />
            </>
          )
        }
      </ToolkitProvider>

    </>
  )
}

export default KeywordTable
