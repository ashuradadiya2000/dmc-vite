import React, { useEffect, useState } from 'react'
import AnalyticsDateRangePicker from './datepicker';
import { useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import { AddProjectBtn, convertSecondsToMinutes, errorToast, formatCash, getPercentage, modifyExportAnalyticsDashboard, navigateApiCall, renderBounceRate, renderRateChange, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import RowComponent from './connect-row';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import TableCustom from '../../../components/custom-table/table';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { toast } from 'react-toastify';
import DisconnectApi from '../../../components/common-api';
import { GaDisconnectAccount, GoogleAuthConnect } from '../../../services/google-analytics';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, dataLoading, setLoading, handleShow, setDateList, mainData, handleShowAdd, currentPage, total, setCurrentPage, setPageSize, pageSize, OverviewProjectDetails, setMainDataList, projectAllData }) => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('analytics_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [projectId, setProjectId] = useState('');
  const [showReConnect, setShowReConnect] = useState(false);
  const handleShowDisconnect = (item) => {
    setProjectId(item);
    if (item?.err_msg) {
      setShowReConnect(true);
    } else {
      setShowDisconnect(true);
    }
  };

  const GoogleDisconnectAccount = async () => {
    try {
      setLoadingDestroy(true);
      var { data, status } = await GaDisconnectAccount(projectId?.id);
      if (status === 200) {
        if (!projectId?.err_msg) {
          toast.success(data?.message);
        }
        ["google_property_id", "google_account_id", "google_access_token", "google_search_token", "site_property", "page_url"]?.forEach(key => localStorage.removeItem(key));
        setShowDisconnect(false);
        await OverviewProjectDetails();
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'analytics');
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
      await GoogleDisconnectAccount();
      var { data, status } = await GoogleAuthConnect();
      if (status === 200) {
        localStorage.setItem('page_url', btoa('google-analytics'));
        window.location.href = data?.data;
        setLoadingDestroy(true);
      }
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/google-analytics`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count == 1 && item?.property_id && item?.account_id) {
      localStorage.setItem('google_property_id', item?.property_id);
      localStorage.setItem('google_account_id', item?.account_id);
      localStorage.setItem("menu_item", 'google-analytics');
    } else if (item?.property_id === null && item?.account_id === null) {
      localStorage.removeItem('google_property_id');
      localStorage.removeItem('google_account_id');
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
      },
    },
    {
      dataField: 'property_name',
      text: 'Property Name',
      hidden: parsedArrayList?.property_name === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.err_msg}</span>
          </div>;
        }
        return (
          <RowComponent
            item={item}
            handleShow={handleShow}
          />
        )
      },
    },
    {
      dataField: 'cur_totalUsers',
      text: 'All User',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_totalUsers === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentUsers = item?.metrics_data?.totalUsers;
        const previousUsers = item?.prev_metrics_data?.totalUsers;
        const totalUser = getPercentage(currentUsers, previousUsers);
        return (
          <>
            {item.error_message}
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentUsers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentUsers ? formatCash(currentUsers) : 0}
              {renderRateChange(currentUsers, previousUsers, totalUser)}
            </>}
          </>
        )
      },
    },
    {
      dataField: 'cur_sessions',
      text: 'Sessions',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_sessions === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentSessions = item?.metrics_data?.sessions;
        const previousSessions = item?.prev_metrics_data?.sessions;
        const totalSessions = getPercentage(currentSessions, previousSessions);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentSessions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentSessions ? formatCash(currentSessions) : 0}
              {renderRateChange(currentSessions, previousSessions, totalSessions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_bounceRate',
      text: 'Boun. rate',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_bounceRate === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentRate = item?.metrics_data?.bounceRate;
        const previousRate = item?.prev_metrics_data?.bounceRate;
        const totalRate = getPercentage(currentRate, previousRate);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentRate == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : renderBounceRate(currentRate)}
              {renderRateChange(currentRate, previousRate, totalRate)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_engagedSessions',
      text: 'Eng. sessions',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_engagedSessions === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentEngaged = item?.metrics_data?.engagedSessions;
        const previousEngaged = item?.prev_metrics_data?.engagedSessions;
        const totalEngaged = getPercentage(currentEngaged, previousEngaged);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentEngaged == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEngaged ? formatCash(currentEngaged) : 0}
              {renderRateChange(currentEngaged, previousEngaged, totalEngaged)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_averageSessionDuration',
      text: 'Avg. Sessions',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_averageSessionDuration === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentDuration = item?.metrics_data?.averageSessionDuration;
        const previousDuration = item?.prev_metrics_data?.averageSessionDuration;
        const totalDuration = getPercentage(currentDuration, previousDuration);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentDuration == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentDuration ? convertSecondsToMinutes(currentDuration) : 0}
              {renderRateChange(currentDuration, previousDuration, totalDuration)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_conversions',
      text: 'Conversions',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_conversions === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentConversions = item?.metrics_data?.conversions;
        const previousConversions = item?.prev_metrics_data?.conversions;
        const totalConversions = getPercentage(currentConversions, previousConversions);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentConversions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentConversions ? formatCash(currentConversions) : 0}
              {renderRateChange(currentConversions, previousConversions, totalConversions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_eventCount',
      text: 'Event count',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_eventCount === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentEvent = item?.metrics_data?.eventCount;
        const previousEvent = item?.prev_metrics_data?.eventCount;
        const totalCount = getPercentage(currentEvent, previousEvent);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentEvent == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEvent ? formatCash(currentEvent) : 0}
              {renderRateChange(currentEvent, previousEvent, totalCount)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_totalRevenue',
      text: 'Total revenue',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.cur_totalRevenue === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentRevenue = item?.metrics_data?.totalRevenue;
        const previousRevenue = item?.prev_metrics_data?.totalRevenue;
        const totalRevenue = getPercentage(currentRevenue, previousRevenue);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentRevenue == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentRevenue ? formatCash(currentRevenue) : 0}
              {renderRateChange(currentRevenue, previousRevenue, totalRevenue)}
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
            {item?.project_con_token_count == 1 ? <button className='connect-link' disabled={!userPermissions.includes('google_analytics')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'analytics_dashboard';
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
        <h5 className='mb-0'>Google Analytics</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
        </div>
        <div className='daterange-picker'>
          <AnalyticsDateRangePicker
            callback={(start, end, _, periodvalue) => {
              setDateList({ start, end })
              setLoading(true);
            }}
          />
        </div>
        <div className='download-column-block'>
          <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportAnalyticsDashboard}
            pageName="analytics"
          />
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['cur_eventCount', 'cur_totalRevenue', 'url']}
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
        btnComponent={<button type="button" onClick={GoogleDisconnectAccount} disabled={loadingDestroy} className="btn btn-danger btn-sm">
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
