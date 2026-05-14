import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import FbInsightsDateRangePicker from './insights/datepicker';
import { AddProjectBtn, errorToast, getPercentage, modifyExportDashboardData, navigateApiCall, renderRateChange, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import RowComponent from './connect-row';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { MetaInsightDisconnect } from '../../../services/google-api';
import DisconnectApi from '../../../components/common-api';
import { toast } from 'react-toastify';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import TableCustom from '../../../components/custom-table/table';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { FbMetaConnect } from '../../../services/facebook-meta';
import usePermission from '../../../helper/usePermission';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, handleShow, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd, FbMetaProjectDetails, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions, redirectPId } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const storedArrayList = localStorage.getItem('facebook_insights');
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

  const handleMetaDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await MetaInsightDisconnect(projectId?.id);
      if (status === 200) {
        setShowDisconnect(false);
        if (!projectId?.err_msg) {
          toast.success(data?.message);
        }
        ['fb_insight_token', 'fb_insight_id', 'fbpage_url']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('meta_access', 'false');
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'facebook');
        await FbMetaProjectDetails();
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
      var { data, status } = await FbMetaConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'fb');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('facebook-insights'));
        window.location.href = data?.data;
        setLoadingDestroy(true);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/facebook-insights`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.fb_insight_token && item?.fb_insight_id) {
      localStorage.setItem('fb_insight_id', item?.fb_insight_id);
      localStorage.setItem('fb_insight_token', item?.fb_insight_token);
      localStorage.setItem("menu_item", 'facebook-insights');
    } else if (item?.fb_insight_id == null && item?.fb_insight_token == null) {
      ['fb_insight_token', 'fb_insight_id']?.forEach(key => localStorage.removeItem(key));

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
      dataField: 'curr_like',
      text: 'Page Likes',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_like === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentLike = item?.curr_like;
        const previousLike = item?.pre_like;
        const totalLike = getPercentage(currentLike, previousLike);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentLike == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLike}
              {renderRateChange(currentLike, previousLike, totalLike)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_follower',
      text: 'Total Followers',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_follower === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentFollower = item?.curr_follower;
        const previousFollower = item?.pre_follower;
        const totalFollower = getPercentage(currentFollower, previousFollower);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentFollower == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentFollower}
              {renderRateChange(currentFollower, previousFollower, totalFollower)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_posts',
      text: 'Total Posts',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_posts === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentPosts = item?.curr_posts;
        const previousPosts = item?.pre_posts;
        const totalPosts = getPercentage(currentPosts, previousPosts);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentPosts == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentPosts}
              {renderRateChange(currentPosts, previousPosts, totalPosts)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_impression',
      text: 'Total Reach',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_impression === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentImpression = item?.curr_impression;
        const previousImpression = item?.pre_impression;
        const totalImpression = getPercentage(currentImpression, previousImpression);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentImpression == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentImpression}
              {renderRateChange(currentImpression, previousImpression, totalImpression)}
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
          <>
            {item?.fb_insight_id == null ? '-' : item?.schedule_posts == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.schedule_posts}
          </>
        )
      }
    },
    {
      dataField: 'curr_link_clicks',
      text: 'link clicks',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_link_clicks === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentLinkClicks = item?.curr_link_clicks;
        const previousLinkClicks = item?.pre_link_clicks;
        const totalLinkClicks = getPercentage(currentLinkClicks, previousLinkClicks);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentLinkClicks == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLinkClicks}
              {renderRateChange(currentLinkClicks, previousLinkClicks, totalLinkClicks)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_engagement',
      text: 'Total Engagement',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.curr_engagement === false ? false : true,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentEngagement = item?.curr_engagement;
        const previousEngagement = item?.pre_engagement;
        const totalEngagement = getPercentage(currentEngagement, previousEngagement);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentEngagement == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEngagement}
              {renderRateChange(currentEngagement, previousEngagement, totalEngagement)}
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
            {item?.fb_insight_id ? <button className='connect-link' disabled={!userPermissions.includes('facebook')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'facebook_insights';

  const removeStroge = () => {
    ['fb_insight_token', 'fb_insight_id']?.forEach(key => localStorage.removeItem(key));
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
        <h5 className='mb-0'>Social Media {`>`} Facebook</h5>
        <ul className='social-list ms-md-auto'>
          {hasPermissions(['facebook']) &&
            <li className='active' style={{ "--color": `#125cde` }}>
              <Link><i className="ri-facebook-fill"></i></Link>
            </li>
          }
          {hasPermissions(['instagram']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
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
        <ProjectChartPage activePage="facebook" />
      </div>}
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'>Facebook</h5>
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
            modifier_name='facebook'
            pageName="facebook"
          />
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['curr_engagement', 'url']}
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