import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import YouTubeDatePicker from './datepicker';
import { AddProjectBtn, formatCash, modifyExportDashboardData, navigateApiCall, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import RowComponent from './connect-row';
import { YoutubeDisconnect } from '../../../services/google-api';
import { toast } from 'react-toastify';
import DisconnectApi from '../../../components/common-api';
import DeleteModal from '../../../components/common-modal/delete-modal';
import TableCustom from '../../../components/custom-table/table';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import { YoutubeConnect } from '../../../services/youtube';
import usePermission from '../../../helper/usePermission';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, projectAllData, setSelectCustomDate, handleShowAdd, lifeTimeDate, YoutubeProjectDetails, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userPermissions, redirectPId } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const storedArrayList = localStorage.getItem('Instagram_insights');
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

  const handleYoutubeDisconnect = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await YoutubeDisconnect(projectId?.id);
      if (status === 200) {
        setShowDisconnect(false);
        toast.success(data?.message);
        localStorage.removeItem('fbpage_url');
        localStorage.setItem('youtube_access', 'false')
        await YoutubeProjectDetails();
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'youtube');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);

    }
  };

  const GetYoutubeConnect = async () => {
    try {
      setLoadingDestroy(true);
      await handleYoutubeDisconnect();
      var { data, status } = await YoutubeConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'youtube');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('youtube'));
        window.location.href = data?.url;
        setLoadingDestroy(true);
      }
    } catch (error) {
      setLoadingDestroy(false);
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/youtube`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.youtube_token) {
      localStorage.setItem('youtube_token', item?.youtube_token);
    } else if (item?.youtube_token === null) {
      localStorage.removeItem('youtube_token');
    }
  };

  const UpdownCount = ({ difference }) => {
    if (difference === 0) return null;
    const isPositive = difference > 0;
    return (
      <sup className='ps-1'>
        <span className={`rate ${isPositive ? 'text-green' : 'text-red'}`}>
          <i className={`ri-arrow-${isPositive ? 'up' : 'down'}-line`}></i>
          {formatCash(Math.abs(difference))}
        </span>
      </sup>
    );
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
      hidden: true,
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
            />
          </>
        )
      }
    },
    {
      dataField: 'curr_views',
      text: 'Views',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_views === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const difference = item?.curr_views - item?.pre_views;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_views == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_views}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_shares',
      text: 'Shares',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_shares === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const difference = item?.curr_shares - item?.pre_shares;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_shares == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_shares}
                <UpdownCount difference={difference} />
              </>}

            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_comments',
      text: 'comments',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_comments === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const difference = item?.curr_comments - item?.pre_comments;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_comments == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_comments}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_subscriber',
      text: 'Subscriber',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_subscriber === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_subscriber == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_subscriber}</>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_likes',
      text: 'Likes',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_likes === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const difference = item?.curr_likes - item?.pre_likes;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_likes == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_likes}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_watch_time',
      text: 'watch time (hours)',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_watch_time === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const difference = item?.curr_watch_time - item?.pre_watch_time;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_watch_time == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{(item?.curr_watch_time / 60)?.toFixed(1)}
                <UpdownCount difference={difference} />
              </>}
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
            {item?.youtube_token ? <button className='connect-link' disabled={!userPermissions.includes('youtube')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'youtube_insights';

  const removeStroge = () => {
    localStorage.removeItem('youtube_token');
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
        <h5 className='mb-0'>Social Media {`>`} Youtube</h5>
        <ul className='social-list ms-auto'>
          {hasPermissions(['facebook']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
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
            <li className='active' style={{ "--color": `#FD0100` }}>
              <Link to={`/youtube-dashboard`}><i className="ri-youtube-line"></i></Link>
            </li>
          }
        </ul>
      </div>
      {!redirectPId && <div className='agency-dashboard-wrapper'>
        <ProjectChartPage activePage="youtube" />
      </div>}
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'>Youtube</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
        </div>
        <div className='daterange-picker'>
          <YouTubeDatePicker
            callback={(start, end) => {
              setSelectCustomDate({ start, end });
            }}
            lifetime_date={lifeTimeDate}
          />
        </div>
        <div className='download-column-block'>
          <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportDashboardData}
            modifier_name='youtube'
            pageName="youtube"
          />
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['url']}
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
        btnComponent={<button type="button" onClick={handleYoutubeDisconnect} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={projectId?.err_msg}
        connectAction={GetYoutubeConnect}
        loadingToken={loadingDestroy}
      />
    </>
  )
}

export default DashboardTable