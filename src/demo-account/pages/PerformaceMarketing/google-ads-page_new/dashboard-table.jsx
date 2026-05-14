import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import { formatCash, getFaviconUrl, getPercentage, modifyExportGAdsDashboard, renderRateChange } from '../../../../helper';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import GoogleDateRangePicker from '../datepicker';
import getSymbolFromCurrency from 'currency-symbol-map';
import { ErrorPlanIcon } from '../../../../components/icons/icons';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import CommonExportData from '../../../../components/export-alldashboard';

const DashboardTable = ({ loading, setLoading, setSelectChartStatus, setSelectCustomDate, handleShowAdd, projectAllData }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('gads_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.removeItem("google_token");
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/google-ads`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count == 1 && item?.g_ads_customer_id && item?.g_ads_manager_id) {
      ['g_ads_customer_id', 'g_ads_currency', 'g_ads_manager_id']?.forEach(key => localStorage.removeItem(key));
      localStorage.setItem("menu_item", 'google-ads');
    } else if (item?.g_ads_customer_id == null && item?.g_ads_manager_id == null && item?.g_ads_currency == null) {
      ['g_ads_customer_id', 'g_ads_currency', 'g_ads_manager_id']?.forEach(key => localStorage.removeItem(key));
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      headerClass: "ps-3",
      className: "ps-3",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <div className='audit-title-url'>
              <span className='url'>
                <span onClick={() => handleComplete(item)}>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
                {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
                  <i className="ri-link"></i>
                  <span className="hover-tooltip">{item?.url}</span>
                </Link> : ''}
              </span>
            </div>
          </>
        )
      }
    },
    {
      dataField: 'url',
      text: 'url',
      hidden: parsedArrayList?.url === false ? false : true,
    },
    {
      dataField: 'account_name',
      text: 'Account Name',
      hidden: parsedArrayList?.account_name === true ? true : false,
      formatter: (_, item, index) => {
        if (item.err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.err_msg}</span>
          </div>;
        }
        return (
          <>
            <span className='white-space'>{item?.account_name}</span>
          </>
        )
      }
    },
    {
      dataField: 'curr_optimization_score',
      text: 'Optimization Score',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_optimization_score === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentScore = item?.curr_optimization_score;
        const previousScore = item?.pre_optimization_score;
        const totalScore = getPercentage(currentScore, previousScore);
        return (
          <>

            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentScore == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentScore}
              {renderRateChange(currentScore, previousScore, totalScore)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_ctr',
      text: 'CTR',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_ctr === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCtr = item?.curr_ctr;
        const previousCtr = item?.pre_ctr;
        const totalCtr = getPercentage(currentCtr, previousCtr);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentCtr == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentCtr}
              {renderRateChange(currentCtr, previousCtr, totalCtr)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_impressions',
      text: 'Impressions',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_impressions === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentImpressions = item?.curr_impressions;
        const previousImpressions = item?.pre_impressions;
        const totalImpressions = getPercentage(currentImpressions, previousImpressions);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentImpressions == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentImpressions).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
              {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_clicks',
      text: 'Clicks',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_clicks === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentClicks = item?.curr_clicks;
        const previousClicks = item?.pre_clicks;
        const totalClicks = getPercentage(currentClicks, previousClicks);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentClicks == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentClicks).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
              {renderRateChange(currentClicks, previousClicks, totalClicks)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_cost',
      text: 'Cost',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cost === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCost = item?.curr_cost;
        const previousCost = item?.pre_cost;
        const totalCost = getPercentage(currentCost, previousCost);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentCost == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{String(currentCost).replace(/(.)(?=(\d{3})+$)/g, '$1,')} </>}
              {renderRateChange(currentCost, previousCost, totalCost)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_conv',
      text: 'Conv.',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_conv === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentConv = item?.curr_conv;
        const previousConv = item?.pre_conv;
        const totalConv = getPercentage(currentConv, previousConv);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentConv == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentConv).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
              {renderRateChange(currentConv, previousConv, totalConv)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_cost_per_conv',
      text: 'Cost / conv.',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cost_per_conv === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentPerConv = item?.curr_cost_per_conv;
        const previousPerConv = item?.pre_cost_per_conv;
        const totalPerConv = getPercentage(currentPerConv, previousPerConv);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentPerConv == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{String(currentPerConv?.toFixed(2)).replace(/(.)(?=(\d{3})+$)/g, '$1,')} </>}
              {renderRateChange(currentPerConv, previousPerConv, totalPerConv)}
            </>}
          </>
        )
      }
    },

    {
      dataField: 'curr_cpc',
      text: 'Avg. CPC',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cpc === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentAvgCpc = item?.curr_cpc;
        const previousAvgCpc = item?.pre_cpc;
        const totalAvgCpc = getPercentage(currentAvgCpc, previousAvgCpc);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentAvgCpc == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{currentAvgCpc?.toFixed(2)}</>}
              {renderRateChange(currentAvgCpc, previousAvgCpc, totalAvgCpc)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_cpm',
      text: 'CPM',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cpm === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCpm = item?.curr_cpm;
        const previousCpm = item?.pre_cpm;
        const totalCpm = getPercentage(currentCpm, previousCpm);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
              {currentCpm == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : formatCash(currentCpm?.toFixed(2))}
              {renderRateChange(currentCpm, previousCpm, totalCpm)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'id',
      text: 'Action',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.project_con_token_count == 1 ? <button className='connect-link'>Disconnect </button> : '-'}
          </>
        )
      }
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };
  const tableId = 'gads_dashboard';
  const { pagination } = TablePagination(projectAllData, tableId, 10);
  return (
    <>
      <>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={projectAllData || []}
          columns={columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <h5 className='mb-0'>Google Ads</h5>
                  <div className='searchbar-block ms-auto'>
                    <SearchBar {...props.searchProps} />
                  </div>
                  <div className='daterange-picker'>
                    <GoogleDateRangePicker
                      callback={(start, end, _, periodvalue, selectCustomDate) => {
                        setSelectChartStatus({ periodvalue, selectCustomDate });
                        setSelectCustomDate({ start, end });
                        setLoading(true);
                      }}
                    />
                  </div>
                  <div className='download-column-block'>
                    <CommonExportData
                      csvdata={projectAllData || []}
                      modifier={modifyExportGAdsDashboard}
                      pageName="google_ads"
                    />
                    <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
                      <i className="ri-add-line align-middle me-2"></i> Add Project
                    </button>
                    <Dropdown className="status-dropdown text-end" autoClose="outside">
                      <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                      <Dropdown.Menu className='analytics-dropdown-menu'>
                        <CustomToggleList
                          {...props.columnToggleProps}
                          tableId={tableId}
                          initialHiddenColumns={['curr_shares', 'curr_profile_views', 'url']}
                          main_dashboard={true}
                        />
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
                <div className="gtable audit-table-list">
                  <CustomTable
                    {...props.baseProps}
                    selectRow={selectRow}
                    pagination={pagination}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </>
    </>
  )
}

export default DashboardTable