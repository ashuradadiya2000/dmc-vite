import React, { useState } from 'react';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import { formatMoney, getFaviconUrl, getPercentage, modifyExportFbMetaDashboard, renderRateChange } from '../../../../helper';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import getSymbolFromCurrency from 'currency-symbol-map';
import FbMetaDateRangePicker from './datepicker';
import { useSelector } from 'react-redux';
import CommonExportData from '../../../../components/export-alldashboard';

const staticData = [
  {
    id: 'd8017417-f9d8-4f5b-90a5-0ddfafcf9e83',
    title: 'demo',
    url: 'https://www.demo.com',
    account_name: 'Demo Interiors',
    curr_reach: 1209453,
    pre_reach: 1824045,
    curr_impressions: 1357483,
    pre_impressions: 2274313,
    curr_spend: 32430.35,
    pre_spend: 40447.93,
    curr_clicks: 8516,
    pre_clicks: 14747,
    curr_cpc: 153.62,
    pre_cpc: 118.1,
    curr_cpm: 1666.01,
    pre_cpm: 1610.91,
    curr_ctr: 16.07,
    pre_ctr: 19.65,
    curr_cpp: 2102.29,
    pre_cpp: 2155.43,
    project_con_token_count: 1,
    fb_acc_id: '12345',
    account_currency: 'USD',
  },
];

const DashboardTable = ({
  loading,
  setLoading,
  handleShow,
  setSelectChartStatus,
  projectAllData,
  setSelectCustomDate,
  handleShowAdd,
}) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('facebook_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/facebook`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count === 1 && item?.fb_acc_id) {
      localStorage.setItem('meta_accountid', item?.fb_acc_id);
      localStorage.removeItem('facebook_dashboard');
      localStorage.setItem('menu_item', 'facebook');
    } else if (item?.fb_acc_id == null) {
      localStorage.removeItem('meta_accountid');
    }
  };

  const [loadingToken, setLoadingToken] = useState(null);

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      hidden: parsedArrayList?.title === true,
      formatter: (_, item) => {
        return (
          <>
            <div className='audit-title-url'>
              <span className='url'>
                <span onClick={() => handleComplete(item)}>
                  {item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}
                </span>
                {item?.url ? (
                  <Link to={item?.url} target='_blank' style={{ cursor: 'pointer' }} className='custom-tooltip'>
                    <i className='ri-link'></i>
                    <span className='hover-tooltip'>{item?.url}</span>
                  </Link>
                ) : (
                  ''
                )}
              </span>
            </div>
          </>
        );
      },
    },
    {
      dataField: 'account_name',
      text: 'Account Name',
      hidden: parsedArrayList?.account_name === true,
      formatter: (_, item, index) => {
        return (
          <>
            {item?.project_con_token_count === 0 ? (
              <button className='connect-link' disabled={loadingToken}>
                Connect {loadingToken ? <Spinner className='ms-2' size='sm' /> : <img src={require('../../../../assets/images/connect-plane.png')} alt='' />}
              </button>
            ) : item?.account_name ? (
              <span style={{ whiteSpace: 'wrap' }}>{item?.account_name}</span>
            ) : item?.account_name == null && item?.fb_acc_id !== null ? (
              <div className='plane-image'>
                <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
              </div>
            ) : item?.project_con_token_count === 1 && item?.fb_acc_id == null ? (
              <button className='connect-link' onClick={() => handleShow(item)}>
                Select account
              </button>
            ) : (
              '-'
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_reach',
      text: 'Reach',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_reach === true,
      formatter: (_, item) => {
        const currentReach = item?.curr_reach;
        const previousReach = item?.pre_reach;
        const totalReach = getPercentage(currentReach, previousReach);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentReach == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentReach) || 0
                )}
                {renderRateChange(currentReach, previousReach, totalReach)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_impressions',
      text: 'Impressions',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_impressions === true,
      formatter: (_, item) => {
        const currentImpressions = item?.curr_impressions;
        const previousImpressions = item?.pre_impressions;
        const totalImpressions = getPercentage(currentImpressions, previousImpressions);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentImpressions == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentImpressions) || 0
                )}
                {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_spend',
      text: 'Amount Spend',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_spend === true,
      formatter: (_, item) => {
        const currentSpend = item?.curr_spend;
        const previousSpend = item?.pre_spend;
        const totalSpend = getPercentage(currentSpend, previousSpend);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentSpend == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  <>
                    ₹{formatMoney(currentSpend)}
                    {renderRateChange(currentSpend, previousSpend, totalSpend)}
                  </>
                )}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_clicks',
      text: 'Clicks',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_clicks === true,
      formatter: (_, item) => {
        const currentClicks = item?.curr_clicks;
        const previousClicks = item?.pre_clicks;
        const totalClicks = getPercentage(currentClicks, previousClicks);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentClicks == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentClicks) || 0
                )}
                {renderRateChange(currentClicks, previousClicks, totalClicks)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_cpc',
      text: 'CPC',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_cpc === true,
      formatter: (_, item) => {
        const currentCPC = item?.curr_cpc;
        const previousCPC = item?.pre_cpc;
        const totalCPC = getPercentage(currentCPC, previousCPC);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentCPC == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentCPC) || 0
                )}
                {renderRateChange(currentCPC, previousCPC, totalCPC)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_cpm',
      text: 'CPM',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_cpm === true,
      formatter: (_, item) => {
        const currentCPM = item?.curr_cpm;
        const previousCPM = item?.pre_cpm;
        const totalCPM = getPercentage(currentCPM, previousCPM);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentCPM == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentCPM) || 0
                )}
                {renderRateChange(currentCPM, previousCPM, totalCPM)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_ctr',
      text: 'CTR',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_ctr === true,
      formatter: (_, item) => {
        const currentCTR = item?.curr_ctr;
        const previousCTR = item?.pre_ctr;
        const totalCTR = getPercentage(currentCTR, previousCTR);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentCTR == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentCTR * 100) + '%'
                )}
                {renderRateChange(currentCTR, previousCTR, totalCTR)}
              </>
            )}
          </>
        );
      },
    },
    {
      dataField: 'curr_cpp',
      text: 'CPP',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_cpp === true,
      formatter: (_, item) => {
        const currentCPP = item?.curr_cpp;
        const previousCPP = item?.pre_cpp;
        const totalCPP = getPercentage(currentCPP, previousCPP);
        return (
          <>
            {item?.project_con_token_count === 0 || item?.fb_acc_id == null ? (
              '-'
            ) : (
              <>
                {currentCPP == null ? (
                  <div className='plane-image'>
                    <img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt='' />
                  </div>
                ) : (
                  formatMoney(currentCPP) || 0
                )}
                {renderRateChange(currentCPP, previousCPP, totalCPP)}
              </>
            )}
          </>
        );
      },
    },
  ];
  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'fb_dashboard';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  const uniqueActionTypes = new Set(projectAllData && projectAllData?.flatMap(item => item?.curr_results_action?.map(ele => ele?.action_type?.replaceAll(' ', '_').toLowerCase())));
  const actionTypeInUniqueList = [...uniqueActionTypes];

  if (projectAllData && actionTypeInUniqueList) {
    projectAllData?.forEach((item, index) => {
      item?.curr_results_action?.forEach((ele, actionIndex) => {
        const field = actionTypeInUniqueList?.find(el => el === ele?.action_type?.replaceAll(' ', '_').toLowerCase());
        if (field && !columns?.find((item) => item?.dataField === field)) {
          columns.push({
            id: `${item?.id}_${actionIndex + 1}`,
            dataField: ele?.action_type?.replaceAll(' ', '_').toLowerCase(),
            text: ele?.action_type || `Action ${actionIndex + 1}`,
            sort: true,
            // hidden: shouldShow === false ? false : true,
            hidden: parsedArrayList[field] === false ? false : true,
            sortFunc: (a, b, order) => {
              if (a === 0 || a === undefined) return 1;
              if (b === 0 || b === undefined) return -1;
              return order === 'asc' ? a - b : b - a;
            },
            formatter: (_, item) => {
              const actionData = item?.curr_results_action && item?.curr_results_action[actionIndex];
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

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={staticData || []}
        columns={columns}
        search
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-list-block flex-wrap'>
                <h5 className='mb-0'>Meta Ads</h5>
                <div className='searchbar-block ms-auto'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='daterange-picker'>
                  <FbMetaDateRangePicker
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
                    modifier={modifyExportFbMetaDashboard}
                    pageName="fb_meta"
                  />
                  <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
                    <i className="ri-add-line align-middle me-2"></i> Add Project
                  </button>
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId='facebook_dashboard'
                        initialHiddenColumns={['curr_cpm', 'curr_ctr', 'curr_cpp', ...actionTypeInUniqueList]}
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
  )
}

export default DashboardTable