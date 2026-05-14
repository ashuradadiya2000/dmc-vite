import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import FbInsightsDateRangePicker from './insights/datepicker';
import { AddProjectBtn, errorToast, getPercentage, modifyExportDashboardData, navigateApiCall, renderRateChange, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import RowComponent from './connect-row';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { InstaInsightDisconnect } from '../../../services/google-api';
import DisconnectApi from '../../../components/common-api';
import { toast } from 'react-toastify';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import TableCustom from '../../../components/custom-table/table';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import { InstaConnect } from '../../../services/instagram';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import usePermission from '../../../helper/usePermission';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, handleShow, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd, InstagramProjectDetails, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userPermissions, redirectPId } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const storedArrayList = localStorage.getItem('instagram_insights');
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
  const handleInstaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await InstaInsightDisconnect(projectId?.id);
      if (status === 200) {
        setShowDisconnect(false);
        toast.success(data?.message);
        localStorage.removeItem('fbpage_url');
        localStorage.removeItem('insta_acc_id');
        localStorage.setItem('instameta_access', 'false');
        await InstagramProjectDetails();
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'Instagram');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };
  const GetInstaConnect = async () => {
    try {
      setLoadingDestroy(true);
      await handleInstaDestroy();
      var { data, status } = await InstaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'insta');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('ins-insights'));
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
    navigate(`/project/${btoa(item?.id)}/ins-insights`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.insta_access_token && item?.insta_acc_id) {
      localStorage.setItem('insta_acc_id', item?.insta_acc_id);
      localStorage.setItem('insta_access_token', item?.insta_access_token);
      localStorage.setItem("menu_item", 'ins-insights');
    } else if (item?.insta_access_token === null && item?.insta_acc_id === null) {
      ['insta_acc_id', 'insta_access_token']?.forEach(key => localStorage.removeItem(key));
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
          <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleComplete(item)} />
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
      formatter: (_, item) => {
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
      dataField: 'curr_likes',
      text: 'Total Likes',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_likes === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentLikes = item?.curr_likes;
        const previousLikes = item?.pre_likes;
        const totalLikes = getPercentage(currentLikes, previousLikes);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentLikes == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLikes}
              {renderRateChange(currentLikes, previousLikes, totalLikes)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'total_followers',
      text: 'Total Followers',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.total_followers === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>{item?.total_followers === 0 ? 0 : item?.total_followers ? item?.total_followers : item?.insta_acc_id == null ? '-' : <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },
    {
      dataField: 'total_posts',
      text: 'Total Posts',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.total_posts === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>{item?.total_posts === 0 ? 0 : item?.total_posts ? item?.total_posts : item?.insta_acc_id == null ? '-' : <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },
    {
      dataField: 'curr_views',
      text: 'Total Views',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_views === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentViews = item?.curr_views;
        const previousViews = item?.pre_views;
        const totalViews = getPercentage(currentViews, previousViews);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentViews == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentViews}
              {renderRateChange(currentViews, previousViews, totalViews)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'schedule_posts',
      text: 'Post Going To Publish',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.schedule_posts === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>{item?.schedule_posts ? item?.schedule_posts : item?.insta_acc_id == null || item?.schedule_posts == 0 ? '-' : <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },

    {
      dataField: 'curr_comments',
      text: 'Total Comments',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_comments === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentComments = item?.curr_comments;
        const previousComments = item?.pre_comments;
        const totalComments = getPercentage(currentComments, previousComments);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentComments == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentComments}
              {renderRateChange(currentComments, previousComments, totalComments)}
            </>}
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
            {item?.insta_acc_id == null ? '-' : <>
              {currentReach == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentReach}
              {renderRateChange(currentReach, previousReach, totalReach)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_shares',
      text: 'Shares',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_shares === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentShares = item?.curr_shares;
        const previousShares = item?.pre_shares;
        const totalShares = getPercentage(currentShares, previousShares);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentShares == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentShares}
              {renderRateChange(currentShares, previousShares, totalShares)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_profile_views',
      text: 'Profile Views',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_profile_views === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentViews = item?.curr_profile_views;
        const previousViews = item?.pre_profile_views;
        const totalViews = getPercentage(currentViews, previousViews);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentViews == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentViews}
              {renderRateChange(currentViews, previousViews, totalViews)}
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
            {item?.insta_acc_id ? <button className='connect-link' disabled={!userPermissions.includes('instagram')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'instagram_insights';

  const removeStroge = () => {
    ['insta_acc_id', 'insta_access_token']?.forEach(key => localStorage.removeItem(key));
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
      <div className='title-list-block social-dashboard'>
        <h5 className='mb-0'>Social Media {`>`} Instagram</h5>
        <ul className='social-list ms-auto instagram'>
          {hasPermissions(['facebook']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
            </li>
          }
          {hasPermissions(['instagram']) &&
            <li className='active' style={{ "--bg-gradient": '90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%' }}>
              <Link to={`/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
            </li>
          }
          {hasPermissions(['linkedin']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/linkedin-dashboard`}><i className="ri-linkedin-fill"></i></Link>
            </li>
          }
          {hasPermissions(['youtube']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/youtube-dashboard`}><i className="ri-youtube-line"></i></Link>
            </li>
          }
        </ul>
      </div>
      {!redirectPId && <div className='agency-dashboard-wrapper'>
        <ProjectChartPage activePage="instagram" />
      </div>}
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'>Instagram</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
        </div>
        <div className='daterange-picker'>
          <FbInsightsDateRangePicker
            callback={(start, end, _, periodvalue, selectCustomDate, periodName) => {
              setSelectChartStatus({ periodvalue, selectCustomDate, periodName });
              setSelectCustomDate({ start, end });
            }}
          />
        </div>
        <div className='download-column-block'>
          <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportDashboardData}
            modifier_name='instagram'
            pageName="instagram"
          />
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['curr_shares', 'curr_profile_views', 'url']}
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
        btnComponent={<button type="button" onClick={handleInstaDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={projectId?.err_msg}
        connectAction={GetInstaConnect}
        loadingToken={loadingDestroy}
      />
    </>
  )
}

export default DashboardTable