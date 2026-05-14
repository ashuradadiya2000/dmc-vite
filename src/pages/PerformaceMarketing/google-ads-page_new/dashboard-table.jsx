import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import { AddProjectBtn, errorToast, formatCash, getPercentage, modifyExportGAdsDashboard, navigateApiCall, renderRateChange, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import GoogleDateRangePicker from '../datepicker';
import getSymbolFromCurrency from 'currency-symbol-map';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { GoogleCredentialsDestroy } from '../../../services/google-api';
import RowComponent from './connect-row';
import DisconnectApi from '../../../components/common-api';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import TableCustom from '../../../components/custom-table/table';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { GoogleConnect, GoogleConnectLogin } from '../../../services/google-ads';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, getGadsProjectDetails, setLoading, handleShow, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('gads_dashboard');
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
  const handleComplete = (item) => {
    localStorage.removeItem("google_token");
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/google-ads`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count == 1 && item?.g_ads_customer_id && item?.g_ads_manager_id) {
      ['g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency']?.forEach(key => localStorage.removeItem(key));
      localStorage.setItem("menu_item", 'google-ads');
    } else if (item?.g_ads_customer_id == null && item?.g_ads_manager_id == null && item?.g_ads_currency == null) {
      ['g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency']?.forEach(key => localStorage.removeItem(key));
    }
  };

  const handleFbAdsDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await GoogleCredentialsDestroy(projectId?.id);
      if (status === 200) {
        if (!projectId?.err_msg) {
          toast.success(data?.message);
        }
        ['g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency', 'gad_refresh_token', 'google_token']?.forEach(key => localStorage.removeItem(key));
        setShowDisconnect(false);
        navigateApiCall(navigate);
        await getGadsProjectDetails();
        await DisconnectApi(btoa(projectId?.id), 'g_ads');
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
      await handleFbAdsDestroy();
      let token;
      try {
        const loginPayload = {
          username: projectId?.id,
          password: "123456",
        };
        const { data: loginData, status: loginStatus } = await GoogleConnectLogin(loginPayload);
        if (loginStatus === 200) {
          token = loginData?.token;
        }
      } catch (error) {

        errorToast(error);
        return null;
      }
      var { data, status } = await GoogleConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'google_ads');
      if (status === 200) {
        localStorage.setItem('page_url', btoa('google-ads'));
        window.location.href = data;
        setLoadingDestroy(true);
      }
    } catch (error) {
      setLoadingDestroy(false);
      console.error("error", error);
      errorToast(error);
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
              {currentScore == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentScore}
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
              {currentCtr == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentCtr}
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
              {currentImpressions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentImpressions).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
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
              {currentClicks == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentClicks).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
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
              {currentCost == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{String(currentCost).replace(/(.)(?=(\d{3})+$)/g, '$1,')} </>}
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
              {currentConv == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : String(currentConv).replace(/(.)(?=(\d{3})+$)/g, '$1,')}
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
              {currentPerConv == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{String(currentPerConv?.toFixed(2)).replace(/(.)(?=(\d{3})+$)/g, '$1,')} </>}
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
              {currentAvgCpc == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{getSymbolFromCurrency(item?.g_ads_currency)}{currentAvgCpc?.toFixed(2)}</>}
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
              {currentCpm == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : formatCash(currentCpm?.toFixed(2))}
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
            {item?.project_con_token_count == 1 ? <button className='connect-link' disabled={!userPermissions.includes('google_ads')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'gads_dashboard';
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
        <h5 className='mb-0'>Google Ads</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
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
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['curr_cpc', 'curr_cpm', 'url']}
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
        btnComponent={<button type="button" onClick={handleFbAdsDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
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