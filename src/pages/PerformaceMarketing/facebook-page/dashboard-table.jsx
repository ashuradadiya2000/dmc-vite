import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import { AddProjectBtn, errorToast, formatMoney, getPercentage, modifyExportFbMetaDashboard, navigateApiCall, renderRateChange, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import getSymbolFromCurrency from 'currency-symbol-map';
import FbMetaDateRangePicker from './datepicker';
import { useSelector } from 'react-redux';
import RowComponent from './connect-row';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { MetaDisconnect } from '../../../services/google-api';
import DisconnectApi from '../../../components/common-api';
import { toast } from 'react-toastify';
import TableCustom from '../../../components/custom-table/table';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { FbMetaConnect } from '../../../services/facebook-meta';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, setLoading, handleShow, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd, FbMetaProjectDetails, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('facebook_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [projectId, setProjectId] = useState('');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [showReConnect, setShowReConnect] = useState(false);
  const handleShowDisconnect = (item) => {
    setProjectId(item);
    if (item?.err_msg) {
      setShowReConnect(true);
    } else {
      setShowDisconnect(true);
    }
  };
  const handleMetaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await MetaDisconnect(projectId?.id);
      if (status === 200) {
        setShowDisconnect(false);
        if (!projectId?.err_msg) {
          toast.success(data?.message);
        }
        localStorage.removeItem('fbpage_url');
        localStorage.removeItem('meta_accountid');
        localStorage.removeItem('fb_insight_id');
        localStorage.removeItem('fb_insight_token');
        localStorage.setItem('fbmeta_access', 'false');
        await FbMetaProjectDetails();
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'fb_ads');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const handleReConnect = async () => {
    try {
      setLoadingDestroy(true);
      await handleMetaDestroy();
      var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb_meta');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('facebook'));
        window.location.href = data?.data;
        setLoadingDestroy(true);
      }
    } catch (error) {
      setLoadingDestroy(false);
      console.error("error", error);
      errorToast(error);
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/facebook`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count == 1 && item?.fb_acc_id) {
      localStorage.setItem('meta_accountid', item?.fb_acc_id);
      localStorage.removeItem('facebook_dashboard');
      localStorage.setItem("menu_item", 'facebook');
    } else if (item?.fb_acc_id == null) {
      localStorage.removeItem('meta_accountid');
    }
  };

  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const handleManualSort = (field, order) => {
    const sortedData = [...projectAllData].sort((a, b) => {
      if (a[field] === null || a[field] === undefined) return 1;
      if (b[field] === null || b[field] === undefined) return -1;

      return order === 'asc'
        ? a[field].localeCompare(b[field])
        : b[field].localeCompare(a[field]);
    });
    setMainDataList(sortedData?.slice(0, pageSize));
  };

  useEffect(() => {
    if (sortField) {
      handleManualSort(sortField, sortOrder);
    }
  }, [projectAllData, sortField, sortOrder]);

  const changeSorting = (field, order) => {
    setSortField(field);
    setSortOrder(order);
  };

  const initialColumns = [
    {
      dataField: 'title',
      text: 'Project Title',
      headerClass: "ps-3",
      className: "ps-3",
      sortable: dataLoading ? false : true,
      onHeadClick: changeSorting,
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleComplete(item)} />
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
            <RowComponent
              item={item}
              handleShow={handleShow}
            />
          </>
        )
      }
    },
    {
      dataField: 'curr_reach',
      text: 'Reach',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_reach === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentReach = item?.curr_reach;
        const previousReach = item?.pre_reach;
        const totalReach = getPercentage(currentReach, previousReach);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentReach == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentReach ? formatMoney(currentReach) : 0}
              {renderRateChange(currentReach, previousReach, totalReach)}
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
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentImpressions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentImpressions ? formatMoney(currentImpressions) : 0}
              {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_spend',
      text: 'Amount Spend',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_spend === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentSpend = item?.curr_spend;
        const previousSpend = item?.pre_spend;
        const totalSpend = getPercentage(currentSpend, previousSpend);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentSpend == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.account_currency)}{currentSpend ? formatMoney(currentSpend) : 0}</>}
              {renderRateChange(currentSpend, previousSpend, totalSpend)}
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
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentClicks == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{currentClicks ? formatMoney(currentClicks) : 0}</>}
              {renderRateChange(currentClicks, previousClicks, totalClicks)}
            </>}</>
        )
      }
    },
    {
      dataField: 'curr_cpc',
      text: 'CPC',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cpc === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCpc = item?.curr_cpc;
        const previousCpc = item?.pre_cpc;
        const totalCpc = getPercentage(currentCpc, previousCpc);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentCpc == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.account_currency)}{currentCpc ? formatMoney(currentCpc) : 0}</>}
              {renderRateChange(currentCpc, previousCpc, totalCpc)}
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
        const currentCpm = item?.curr_cpm
        const previousCpm = item?.pre_cpm;
        const totalCpm = getPercentage(currentCpm, previousCpm);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentCpm == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{currentCpm ? formatMoney(currentCpm) : 0}</>}
              {renderRateChange(currentCpm, previousCpm, totalCpm)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_ctr',
      text: 'CTR',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_ctr === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCtr = item?.curr_ctr;
        const previousCtr = item?.pre_ctr;
        const totalCtr = getPercentage(currentCtr, previousCtr);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentCtr == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{currentCtr ? formatMoney(currentCtr) : 0}</>}
              {renderRateChange(currentCtr, previousCtr, totalCtr)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_cpp',
      text: 'CPP',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_cpp === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCpp = item?.curr_cpp;
        const previousCpp = item?.pre_cpp;
        const totalCpp = getPercentage(currentCpp, previousCpp);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.fb_acc_id == null ? '-' : <>
              {currentCpp == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{currentCpp ? formatMoney(currentCpp) : 0}</>}
              {renderRateChange(currentCpp, previousCpp, totalCpp)}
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
            {item?.project_con_token_count == 1 ? <button className='connect-link' disabled={!userPermissions.includes('facebook_ads')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'fb_dashboard';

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

  const [searchValue, setSearchValue] = useState('');
  const handleSearch = (e) => {
    const searchKeyword = e.target.value;
    setSearchValue(e.target.value);
    if (searchKeyword?.length > 1) {
      const filtered = projectAllData?.filter((item) =>
        [item?.title, item?.account_name].some((val) =>
          String(val).toLowerCase().includes(searchKeyword.toLowerCase())
        )
      );
      const sorted = sortDataAlphabetically(filtered, 'title', 'asc');
      setMainDataList(sorted);
    } else {
      setMainDataList(projectAllData?.slice(0, pageSize));
    }
  };

  const [columns, setColumns] = useState(initialColumns);
  const handleColumnToggle = (dataField, hidden) => {
    setColumns(prevColumns =>
      prevColumns?.map(col =>
        col?.dataField === dataField ? { ...col, hidden } : col
      )
    );
  };
  const handleClearSearch = () => {
    setSearchValue('');
    setMainDataList(projectAllData?.slice(0, pageSize));
  };
  return (
    <>
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'>Meta Ads</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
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
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['curr_cpm', 'curr_ctr', 'curr_cpp', 'url', ...actionTypeInUniqueList]}
                main_dashboard={true}
              />
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
      <div className="gtable audit-table-list keyword-table-block">
        <div className={`react-bootstrap-table ${dataLoading ? 'disabled-sorting' : ''}`}>
          <TableCustom
            columns={columns?.filter(col => !col?.hidden)}
            data={mainData || []}
            loading={loading}
          />
        </div>
        <div className='row g-3 mt-1'>
          <div className='col-md-6'>
            <TableParpageSelect
              className='custom-table-pagination-select'
              value={pageSize.toString()}
              onChange={(e) => setPageSize(e.target.value)}
              option={[10, 25, 50, 100]}
              disabled={dataLoading || total < 10}
            />
          </div>
          <div className='col-md-6'>
            <CustomTablePagination
              onPageChange={page => setCurrentPage(page)}
              totalCount={total}
              currentPage={currentPage}
              pageSize={pageSize}
              disabled={dataLoading}
            />
          </div>
        </div>
      </div>
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleMetaDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={projectId?.err_msg}
        connectAction={handleReConnect}
        loadingToken={loadingDestroy}
      />
    </>
  )
}

export default DashboardTable